begin;

alter table public.delivery_settings add column google_places_enabled boolean not null default true;

-- Each line is an authorized postal code followed by the full neighborhood.
alter table public.delivery_zones add column manual_areas text not null default '';

create function public.google_places_enabled() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select google_places_enabled from public.delivery_settings where id), false)
$$;

create function public.quote_delivery_address(p_delivery jsonb)
returns table(available boolean, distance_km numeric, zone_id uuid, zone_name text, extra_fee numeric)
language plpgsql stable security definer set search_path = public as $$
begin
  if p_delivery->>'latitude' is not null or p_delivery->>'longitude' is not null then
    return query select * from public.get_delivery_quote(
      (p_delivery->>'latitude')::double precision, (p_delivery->>'longitude')::double precision);
    return;
  end if;
  return query
    select true, null::numeric, z.id, z.name, z.extra_fee
    from public.delivery_zones z
    where public.get_delivery_service_status() and z.is_active
      and btrim(p_delivery->>'street') <> '' and btrim(p_delivery->>'exteriorNumber') <> ''
      and btrim(p_delivery->>'postalCode') ~ '^[0-9]{5}$'
      and btrim(p_delivery->>'neighborhood') <> ''
      and lower(btrim(p_delivery->>'postalCode') || ' ' || btrim(p_delivery->>'neighborhood'))
          = any(string_to_array(lower(z.manual_areas), E'\n'))
      -- Conflicting active zones must never produce an arbitrary tariff.
      and not exists (
        select 1 from public.delivery_zones other
        where other.id <> z.id and other.is_active
          and lower(btrim(p_delivery->>'postalCode') || ' ' || btrim(p_delivery->>'neighborhood'))
              = any(string_to_array(lower(other.manual_areas), E'\n'))
      );
  if not found then
    return query select false, null::numeric, null::uuid, null::text, 0::numeric;
  end if;
end $$;
grant execute on function public.quote_delivery_address(jsonb), public.google_places_enabled() to anon, authenticated;

alter table public.web_customer_addresses
  alter column latitude drop not null, alter column longitude drop not null,
  add constraint saved_address_coordinate_pair check ((latitude is null) = (longitude is null));

-- Preserve later changes to pricing, modifiers, accounts and fulfillment checks.
do $migration$
declare
  fn record;
  body text;
  changed integer := 0;
begin
  for fn in
    select p.proname, pg_get_functiondef(p.oid) as definition
    from pg_proc p where p.pronamespace = 'public'::regnamespace
      and p.proname in ('create_kitchen_order','update_kitchen_order','create_web_order','save_my_web_customer_default_address')
  loop
    body := fn.definition;
    if fn.proname = 'save_my_web_customer_default_address' then
      body := replace(body, 'if p_latitude is null', 'if (p_latitude is null) <> (p_longitude is null)');
      body := replace(body, 'or p_longitude is null', '');
    elsif position('public.get_delivery_quote(' in body) > 0 then
      body := regexp_replace(body,
        '(v_(delivery_)?latitude) is null\s+or (v_(delivery_)?longitude) is null',
        '(\1 is null) <> (\3 is null)');
      if body = fn.definition then raise exception 'Unexpected coordinate guard in %', fn.proname; end if;
      body := regexp_replace(body, 'public.get_delivery_quote\([^)]+\)', 'public.quote_delivery_address(p_delivery)');
      if position('public.quote_delivery_address(p_delivery)' in body) = 0 then raise exception 'Missing quote'; end if;
    else
      continue;
    end if;
    if body = fn.definition then raise exception 'Unexpected definition for %', fn.proname; end if;
    execute body;
    changed := changed + 1;
  end loop;
  if changed <> 4 then raise exception 'Expected 4 delivery functions, found %', changed; end if;
end $migration$;
commit;
