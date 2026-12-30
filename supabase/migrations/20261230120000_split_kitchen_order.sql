-- The second ticket is an independent counter sale. The source keeps its
-- tracking code, web identity, delivery fee, driver and delivery instructions.
create table public.kitchen_order_splits (
  new_order_id uuid primary key references public.orders(id),
  source_order_id uuid not null references public.orders(id),
  split_by uuid not null,
  created_at timestamptz not null default now(),
  moved_total numeric(12,2) not null check (moved_total > 0),
  quantities jsonb not null
);
create index kitchen_order_splits_source_idx on public.kitchen_order_splits(source_order_id);
alter table public.kitchen_order_splits enable row level security;
revoke all on public.kitchen_order_splits from public, anon, authenticated;

create function public.split_kitchen_order(
  p_order_id uuid, p_expected_total numeric, p_expected_status text, p_lines jsonb
) returns uuid
language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  src public.orders%rowtype;
  line public.order_items%rowtype;
  component public.order_item_components%rowtype;
  child uuid;
  new_line uuid;
  new_component uuid;
  qty integer;
  moved numeric := 0;
  gross numeric := 0;
  remaining integer := 0;
  actor uuid := auth.uid();
begin
  if not exists (select 1 from public.profiles where id = actor and coalesce(is_active,true)
    and role::text in ('seller','operator','admin')) then
    raise exception 'No tienes permiso para dividir pedidos.';
  end if;
  select * into src from public.orders where id = p_order_id for update;
  if not found or src.status not in ('pending','preparing','ready')
    or src.status is distinct from p_expected_status or src.total is distinct from p_expected_total then
    raise exception 'El pedido cambió. Actualiza Cocina antes de dividirlo.';
  end if;
  if exists (select 1 from public.order_payments where order_id=src.id)
    or exists (select 1 from public.order_payment_movements where order_id=src.id)
    or exists (select 1 from public.order_refunds where order_id=src.id)
    or exists (select 1 from public.invoice_order_links where order_id=src.id)
    or exists (select 1 from public.order_inventory_consumptions where order_id=src.id)
    or exists (select 1 from public.event_requests where pos_order_id=src.id) then
    raise exception 'No se puede dividir un pedido con pagos, devoluciones, factura, consumo o evento.';
  end if;
  if src.order_kind <> 'sale' or src.quantity_promotion_discount <> 0 or src.pricing_promotion_discount <> 0
    or exists (select 1 from public.order_modifier_promotion_discounts where order_id=src.id)
    or exists (select 1 from public.loyalty_redemptions where order_id=src.id)
    or exists (select 1 from public.promo_redemptions where order_id=src.id) then
    raise exception 'Los pedidos con descuentos o premios no se pueden dividir.';
  end if;

  perform 1 from public.order_items where order_id=src.id order by id for update;
  if jsonb_typeof(p_lines) is distinct from 'object'
    or (select count(*) from jsonb_object_keys(p_lines)) <>
       (select count(*) from public.order_items where order_id=src.id) then
    raise exception 'La lista de productos cambió.';
  end if;
  -- Validate every line, including those left behind, after acquiring locks.
  for line in select * from public.order_items where order_id=src.id loop
    qty := (p_lines -> line.id::text ->> 'move')::integer;
    if qty is null or qty < 0 or qty > line.quantity
      or (p_lines -> line.id::text ->> 'quantity')::integer is distinct from line.quantity
      or (p_lines -> line.id::text ->> 'price')::numeric is distinct from line.price_at_purchase
      or line.reward_source is not null or line.price_at_purchase < 0 then
      raise exception 'Revisa las cantidades, precios y premios del pedido.';
    end if;
    if exists (select 1 from public.products where id=line.product_id
      and lower(trim(name)) in ('envío a domicilio','envio a domicilio')) then
      if qty > 0 then raise exception 'El envío debe permanecer en el pedido original.'; end if;
    else
      remaining := remaining + line.quantity - qty;
    end if;
    gross := gross + line.quantity * line.price_at_purchase;
    moved := moved + qty * line.price_at_purchase;
  end loop;
  if gross <> src.total or remaining < 1 or moved <= 0 or moved >= src.total then
    raise exception 'Cada pedido necesita productos y saldo positivo. Verifica los descuentos.';
  end if;

  insert into public.orders(total,status,order_source,fulfillment_type,customer_name,customer_phone,client_request_id)
  values (moved,src.status,'pos','pickup',src.customer_name,src.customer_phone,gen_random_uuid())
  returning id into child;
  for line in select * from public.order_items where order_id=src.id order by created_at,id loop
    qty := (p_lines -> line.id::text ->> 'move')::integer;
    if qty = 0 then continue; end if;
    if qty = line.quantity then
      update public.order_items set order_id=child where id=line.id;
      continue;
    end if;
    update public.order_items set quantity=quantity-qty where id=line.id;
    insert into public.order_items(order_id,product_id,quantity,price_at_purchase,notes,is_prepared,prepared_at,prepared_by,cooking_method)
    values(child,line.product_id,qty,line.price_at_purchase,line.notes,line.is_prepared,line.prepared_at,line.prepared_by,line.cooking_method)
    returning id into new_line;
    insert into public.order_item_modifiers(order_item_id,modifier_id,extra_price_applied)
    select new_line,modifier_id,extra_price_applied from public.order_item_modifiers where order_item_id=line.id;
    insert into public.order_item_check_selections(order_item_id,group_id,option_id,group_name_applied,option_name_applied,is_selected,default_selected_applied)
    select new_line,group_id,option_id,group_name_applied,option_name_applied,is_selected,default_selected_applied
    from public.order_item_check_selections where order_item_id=line.id;
    for component in select * from public.order_item_components where order_item_id=line.id loop
      insert into public.order_item_components(order_item_id,product_id,component_type,label,quantity,notes,position,cooking_method)
      values(new_line,component.product_id,component.component_type,component.label,component.quantity,component.notes,component.position,component.cooking_method)
      returning id into new_component;
      insert into public.order_item_component_modifiers(order_item_component_id,modifier_id,extra_price_applied)
      select new_component,modifier_id,extra_price_applied from public.order_item_component_modifiers
      where order_item_component_id=component.id;
    end loop;
  end loop;

  -- Moving a whole line only fires promotion refreshes for its new parent.
  perform public.recalculate_order_quantity_promotions(src.id);
  perform public.recalculate_order_pricing_promotions(src.id);
  if exists(select 1 from public.orders where id in (src.id,child) and
    (quantity_promotion_discount <> 0 or pricing_promotion_discount <> 0)) then
    raise exception 'La división cambiaría las promociones. Se conservó el pedido original.';
  end if;
  update public.orders set total=src.total-moved where id=src.id;
  insert into public.kitchen_order_splits(new_order_id,source_order_id,split_by,moved_total,quantities)
  values(child,src.id,actor,moved,p_lines);
  return child;
end $$;
revoke all on function public.split_kitchen_order(uuid,numeric,text,jsonb) from public, anon;
grant execute on function public.split_kitchen_order(uuid,numeric,text,jsonb) to authenticated;
