-- Read-only preflight. split_kitchen_order still validates under lock at commit.
create function public.kitchen_split_restriction(p_order_id uuid)
returns text language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  src public.orders%rowtype;
  units bigint;
  gross numeric;
  rewarded boolean;
begin
  if not exists (select 1 from public.profiles where id=auth.uid() and coalesce(is_active,true)
      and role::text in ('seller','operator','admin')) then
    return 'No tienes permiso para dividir pedidos.';
  end if;
  select * into src from public.orders where id=p_order_id;
  if not found or src.status not in ('pending','preparing','ready') then
    return 'El estado actual del pedido no permite dividirlo.';
  end if;

  select sum(i.quantity) filter (where lower(trim(p.name)) not in ('envío a domicilio','envio a domicilio')),
         sum(i.quantity*i.price_at_purchase), bool_or(i.reward_source is not null)
    into units, gross, rewarded
    from public.order_items i join public.products p on p.id=i.product_id
    where i.order_id=src.id;

  if rewarded or src.order_kind <> 'sale'
    or exists (select 1 from public.loyalty_redemptions where order_id=src.id)
    or exists (select 1 from public.promo_redemptions where order_id=src.id) then
    return 'El pedido incluye un premio o canje.';
  end if;
  if src.quantity_promotion_discount <> 0 or src.pricing_promotion_discount <> 0
    or exists (select 1 from public.order_modifier_promotion_discounts where order_id=src.id) then
    return 'El pedido tiene un descuento aplicado.';
  end if;
  if exists (select 1 from public.order_payments where order_id=src.id)
    or exists (select 1 from public.order_payment_movements where order_id=src.id)
    or exists (select 1 from public.order_refunds where order_id=src.id) then
    return 'El pedido ya tiene pagos o devoluciones.';
  end if;
  if exists (select 1 from public.invoice_order_links where order_id=src.id)
    or exists (select 1 from public.order_inventory_consumptions where order_id=src.id)
    or exists (select 1 from public.event_requests where pos_order_id=src.id) then
    return 'El pedido está vinculado a una factura, consumo de inventario o evento.';
  end if;
  if coalesce(units,0) < 2 then
    return 'Se necesitan al menos dos unidades sin contar el envío.';
  end if;
  if gross is distinct from src.total or src.total <= 0 then
    return 'El total no se puede repartir entre los productos.';
  end if;
  return '';
end $$;
revoke all on function public.kitchen_split_restriction(uuid) from public, anon;
grant execute on function public.kitchen_split_restriction(uuid) to authenticated;
