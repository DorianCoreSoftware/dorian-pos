-- DorianCore - Cobro combinado de varias órdenes
-- Mantiene cada pedido y su ledger independientes, pero registra todos los
-- pagos dentro de una sola transacción PostgreSQL.

create or replace function public.register_combined_order_payment(
  p_order_ids uuid[],
  p_payment_method text,
  p_amount_received numeric default null,
  p_payment_reference text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_role text;
  v_order_id uuid;
  v_state jsonb;
  v_balance numeric(10,2);
  v_total_due numeric(10,2) := 0;
  v_applied_before numeric(10,2) := 0;
  v_allocated_received numeric(10,2);
  v_results jsonb := '[]'::jsonb;
  v_unique_count integer;
begin
  if auth.uid() is null then
    raise exception 'Debes iniciar sesión para registrar un pago.';
  end if;

  select p.role::text
  into v_role
  from public.profiles p
  where p.id = auth.uid()
    and coalesce(p.is_active, true) = true;

  if coalesce(v_role, '') not in ('admin','seller','operator','driver') then
    raise exception 'No tienes permisos para registrar pagos.';
  end if;

  if p_payment_method not in ('cash','card','transfer') then
    raise exception 'Método de pago inválido.';
  end if;

  if p_order_ids is null or cardinality(p_order_ids) < 2 then
    raise exception 'Selecciona al menos dos pedidos para combinar el cobro.';
  end if;

  select count(distinct x)
  into v_unique_count
  from unnest(p_order_ids) as x;

  if v_unique_count <> cardinality(p_order_ids) then
    raise exception 'La selección contiene pedidos duplicados.';
  end if;

  if p_payment_method = 'transfer' and length(trim(coalesce(p_payment_reference, ''))) < 3 then
    raise exception 'Captura la referencia o folio de la transferencia.';
  end if;

  -- Calcula el saldo conjunto antes de registrar nada. La función que registra
  -- cada movimiento vuelve a validar y bloquear cada orden; si una cambia en
  -- medio, cualquier excepción revierte esta operación completa.
  foreach v_order_id in array p_order_ids loop
    v_state := public.get_order_payment_state(v_order_id);
    v_balance := round(coalesce((v_state ->> 'balanceDue')::numeric, 0), 2);

    if v_balance <= 0 then
      raise exception 'Uno de los pedidos seleccionados ya no tiene saldo pendiente.';
    end if;

    if coalesce((v_state ->> 'creditDue')::numeric, 0) > 0 then
      raise exception 'Uno de los pedidos seleccionados tiene saldo a favor pendiente de resolver.';
    end if;

    perform public.assert_order_fully_prepared(v_order_id);
    v_total_due := round(v_total_due + v_balance, 2);
  end loop;

  if p_payment_method = 'cash' then
    if p_amount_received is null or round(p_amount_received, 2) < v_total_due then
      raise exception 'La cantidad recibida no cubre el total combinado de $%.', v_total_due;
    end if;
  else
    p_amount_received := null;
  end if;

  foreach v_order_id in array p_order_ids loop
    v_state := public.get_order_payment_state(v_order_id);
    v_balance := round(coalesce((v_state ->> 'balanceDue')::numeric, 0), 2);

    if p_payment_method = 'cash' then
      -- Reparte la cantidad recibida entre órdenes. Las primeras reciben
      -- exactamente su saldo y la última absorbe el cambio global, evitando
      -- duplicar efectivo o cambio en caja.
      if v_applied_before + v_balance < v_total_due then
        v_allocated_received := v_balance;
      else
        v_allocated_received := round(p_amount_received - v_applied_before, 2);
      end if;
    else
      v_allocated_received := null;
    end if;

    v_state := public.register_order_payment_movement(
      v_order_id,
      p_payment_method,
      v_balance,
      v_allocated_received,
      case
        when p_payment_method = 'transfer' then trim(p_payment_reference)
        else null
      end,
      'final'
    );

    v_results := v_results || jsonb_build_array(v_state);
    v_applied_before := round(v_applied_before + v_balance, 2);
  end loop;

  return v_results;
end;
$$;

revoke all on function public.register_combined_order_payment(uuid[],text,numeric,text) from public;
grant execute on function public.register_combined_order_payment(uuid[],text,numeric,text) to authenticated;
