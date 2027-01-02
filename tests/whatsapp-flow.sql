-- Isolated database only. Requires mock auth.uid(), vault and net.http_post.
do $$
declare
  a uuid:=gen_random_uuid(); b uuid:=gen_random_uuid(); c uuid:=gen_random_uuid();
  req uuid:=gen_random_uuid(); driver uuid:=gen_random_uuid();
begin
  assert not public.order_whatsapp_enabled();
  insert into vault.decrypted_secrets values ('project_url','https://test.invalid'),('whatsapp_order_secret',repeat('x',32));
  assert public.order_whatsapp_enabled();
  insert into public.orders(id,client_request_id,status,order_source,customer_phone,driver_id,fulfillment_type)
    values (a,req,'pending','web','4171234567',null,'pickup'),
           (b,req,'pending','web','4171234567',driver,'delivery'),
           (c,req,'pending','pos',null,null,'pickup');
  assert not public.opt_in_order_whatsapp(a,gen_random_uuid(),'4171234567');
  assert not public.opt_in_order_whatsapp(a,req,'4171234568');
  assert not public.opt_in_order_whatsapp(c,req,'4171234567');
  assert public.opt_in_order_whatsapp(a,req,'4171234567');
  assert public.opt_in_order_whatsapp(b,req,'4171234567');
  update public.orders set status='ready';
  assert (select count(*)=1 from net.requests);
  assert (select phone='524171234567' from public.claim_order_whatsapp(a));
  assert (select count(*)=0 from public.claim_order_whatsapp(a));
  update public.orders set status='preparing' where id=a;
  update public.orders set status='ready' where id=a;
  assert (select count(*)=1 from net.requests);
  update public.orders set status='on_the_way' where id=b;
  insert into public.profiles values(driver,'driver',true);
  assert public.driver_whatsapp_arrival(b,true) is null;
  perform set_config('app.test_uid',driver::text,true);
  assert public.driver_whatsapp_arrival(b)='waiting';
  assert public.driver_whatsapp_arrival(b,true)='queued';
  assert public.driver_whatsapp_arrival(b,true)='queued';
  assert (select count(*)=2 from net.requests);
  assert (select status='on_the_way' from public.orders where id=b);
  assert (select kind='delivery' from public.claim_order_whatsapp(b));
  update public.profiles set role='seller' where id=driver;
  assert public.opt_in_order_whatsapp(c,req,'4171234567');
  update public.orders set status='cancelled' where id=c;
  assert (select count(*)=0 from public.claim_order_whatsapp(c));
  assert not has_table_privilege('anon','public.order_whatsapp_alerts','select');
  assert not has_function_privilege('authenticated','public.claim_order_whatsapp(uuid)','execute');
end $$;
