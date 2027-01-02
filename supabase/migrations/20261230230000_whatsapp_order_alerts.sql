-- One opt-in per order. No historical enrollment or marketing rights.
create extension if not exists pg_net;
create table public.order_whatsapp_alerts (
  order_id uuid primary key references public.orders(id) on delete cascade,
  destination text check (destination ~ '^52[0-9]{10}$'),
  event text not null check(event in ('pickup','delivery')),
  consent_at timestamptz not null default now(),
  state text not null default 'waiting' check(state in ('waiting','queued','sending','accepted','failed','unknown','cancelled')),
  driver_id uuid,
  queued_at timestamptz,
  request_id bigint,
  finished_at timestamptz,
  provider_id text,
  error_code text
);
alter table public.order_whatsapp_alerts enable row level security;
revoke all on public.order_whatsapp_alerts from public, anon, authenticated;
grant select,update on public.order_whatsapp_alerts to service_role;

create function public.order_whatsapp_enabled() returns boolean
language sql stable security definer set search_path='' as $$
  select exists(select from vault.decrypted_secrets where name='whatsapp_order_secret' and length(decrypted_secret)>=32)
     and exists(select from vault.decrypted_secrets where name='project_url' and decrypted_secret like 'https://%')
$$;
revoke all on function public.order_whatsapp_enabled() from public;
grant execute on function public.order_whatsapp_enabled() to anon,authenticated;

-- pg_net starts only after commit. Never call Meta in an order transaction.
create function public.queue_order_whatsapp(p_order uuid) returns text
language plpgsql security definer set search_path='' as $$
declare endpoint text; secret text; rid bigint; result text;
begin
  update public.order_whatsapp_alerts set state='queued',queued_at=now(),
    driver_id=case when event='delivery' then auth.uid() end
  where order_id=p_order and state='waiting';
  if not found then
    select state into result from public.order_whatsapp_alerts where order_id=p_order;
    return result;
  end if;
  select rtrim(decrypted_secret,'/') into endpoint from vault.decrypted_secrets where name='project_url';
  select decrypted_secret into secret from vault.decrypted_secrets where name='whatsapp_order_secret';
  if not public.order_whatsapp_enabled() then raise exception 'WhatsApp disabled'; end if;
  select net.http_post(url=>endpoint||'/functions/v1/order-whatsapp',
    headers=>jsonb_build_object('Content-Type','application/json','x-order-secret',secret),
    body=>jsonb_build_object('orderId',p_order), timeout_milliseconds=>20000) into rid;
  update public.order_whatsapp_alerts set request_id=rid where order_id=p_order;
  return 'queued';
exception when others then
  update public.order_whatsapp_alerts set state='failed',error_code='queue',finished_at=now(),destination=null
    where order_id=p_order and state='waiting';
  return 'failed';
end $$;
revoke all on function public.queue_order_whatsapp(uuid) from public,anon,authenticated;

create function public.opt_in_order_whatsapp(p_order uuid,p_request uuid,p_phone text)
returns boolean language plpgsql security definer set search_path='' as $$
declare o public.orders%rowtype;
begin
  if not public.order_whatsapp_enabled() or p_phone is null or p_phone !~ '^[0-9]{10}$' then return false; end if;
  select * into o from public.orders where id=p_order and client_request_id=p_request
    and created_at > now()-interval '10 minutes' and status in ('pending','preparing','ready')
    and fulfillment_type in ('pickup','delivery') for update;
  if not found then return false; end if;
  if o.order_source='web' then
    if regexp_replace(coalesce(o.customer_phone,''),'[^0-9]','','g') not in (p_phone,'52'||p_phone) then return false; end if;
  elsif o.order_source='pos' then
    if not exists(select from public.profiles where id=auth.uid() and is_active and role in ('admin','seller','operator')) then return false; end if;
  else return false;
  end if;
  insert into public.order_whatsapp_alerts(order_id,destination,event)
    values(o.id,'52'||p_phone,o.fulfillment_type) on conflict do nothing;
  if o.status='ready' and o.fulfillment_type='pickup' then perform public.queue_order_whatsapp(o.id); end if;
  return exists(select from public.order_whatsapp_alerts where order_id=o.id
    and (destination='52'||p_phone or state='accepted') and state in ('waiting','queued','sending','accepted'));
end $$;
revoke all on function public.opt_in_order_whatsapp(uuid,uuid,text) from public;
grant execute on function public.opt_in_order_whatsapp(uuid,uuid,text) to anon,authenticated;

create function public.handle_order_whatsapp() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.status in ('cancelled','delivered') or new.fulfillment_type is distinct from old.fulfillment_type then
    update public.order_whatsapp_alerts set state='cancelled',destination=null,finished_at=now()
      where order_id=new.id and state in ('waiting','queued');
  elsif new.status='ready' and new.fulfillment_type='pickup' and old.status is distinct from 'ready' then
    perform public.queue_order_whatsapp(new.id);
  end if;
  return new;
exception when others then
  raise warning 'WhatsApp alert skipped';
  return new;
end $$;
revoke all on function public.handle_order_whatsapp() from public;
create trigger order_whatsapp_status after update of status,fulfillment_type on public.orders
  for each row execute function public.handle_order_whatsapp();

create function public.driver_whatsapp_arrival(p_order uuid,p_notify boolean default false)
returns text language plpgsql security definer set search_path='' as $$
declare result text;
begin
  perform 1 from public.orders o join public.profiles p on p.id=o.driver_id
    where o.id=p_order and o.status='on_the_way' and o.fulfillment_type='delivery'
      and p.id=auth.uid() and p.role='driver' and p.is_active for update of o;
  if not found then return null; end if;
  select state into result from public.order_whatsapp_alerts where order_id=p_order and event='delivery';
  if result='waiting' and p_notify then return public.queue_order_whatsapp(p_order); end if;
  return result;
end $$;
revoke all on function public.driver_whatsapp_arrival(uuid,boolean) from public,anon;
grant execute on function public.driver_whatsapp_arrival(uuid,boolean) to authenticated;

create function public.claim_order_whatsapp(p_order uuid)
returns table(phone text,kind text) language sql security definer set search_path='' as $$
  update public.order_whatsapp_alerts a set state='sending'
  from public.orders o where o.id=p_order and a.order_id=o.id and a.state='queued'
    and a.queued_at>now()-interval '3 minutes' and a.event=o.fulfillment_type
    and ((a.event='pickup' and o.status='ready') or
         (a.event='delivery' and o.status='on_the_way' and a.driver_id=o.driver_id))
  returning a.destination,a.event
$$;
revoke all on function public.claim_order_whatsapp(uuid) from public,anon,authenticated;
grant execute on function public.claim_order_whatsapp(uuid) to service_role;

-- Expire stalled requests without resending or retaining a second copy of the phone.
create extension if not exists pg_cron;
select cron.schedule('order-whatsapp-expiry','*/5 * * * *',$job$
  update public.order_whatsapp_alerts
    set destination=null,finished_at=now(),state=case when state='waiting' then 'cancelled' else 'unknown' end,
        error_code='expired'
    where (state in ('queued','sending') and queued_at < now()-interval '3 minutes')
       or (state='waiting' and consent_at < now()-interval '24 hours')
$job$);
