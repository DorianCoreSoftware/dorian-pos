-- Run on a disposable database after migrations.
begin;
update public.delivery_settings set is_enabled = true where id;
update public.delivery_zones set is_active = false;
insert into public.delivery_zones (name, min_distance_km, max_distance_km, extra_fee, is_active, manual_areas)
values ('Prueba manual', 0, 1, 15, true, E'12345 Centro\n12346 Norte');

do $$
declare
  address jsonb := '{"street":"Sol","exteriorNumber":"7","neighborhood":" centro ","postalCode":"12345","latitude":null,"longitude":null}';
  result record;
  change jsonb;
begin
  select * into strict result from public.quote_delivery_address(address);
  assert result.available and result.extra_fee = 15 and result.distance_km is null and result.zone_id is not null;
  foreach change in array array['{"street":""}'::jsonb, '{"exteriorNumber":" "}', '{"postalCode":"12346"}', '{"neighborhood":"Sur"}', '{"postalCode":null}']
  loop
    assert not (select available from public.quote_delivery_address(address || change));
  end loop;
  update public.delivery_settings set is_enabled = false;
  assert not (select available from public.quote_delivery_address(address));
  update public.delivery_settings set is_enabled = true;
  insert into public.delivery_zones (name, min_distance_km, max_distance_km, extra_fee, is_active, manual_areas)
  values ('Prueba duplicada', 1, 2, 20, true, '12345 Centro');
  assert not (select available from public.quote_delivery_address(address));
  update public.delivery_zones set is_active = false;
  assert not (select available from public.quote_delivery_address(address));
end $$;
rollback;
