-- Isolated fixture only. Run against a disposable test database with a seller
-- session, stub products and no active promotions. Never run against live orders.
begin;
do $$
declare
  original uuid;
  child uuid;
  a uuid;
  b uuid;
  component uuid;
  product uuid;
  payload jsonb;
  invalid jsonb;
begin
  insert into products(name) values('Combo prueba') returning id into product;
  insert into orders(total,status,order_source,fulfillment_type)
  values (250,'preparing','pos','pickup') returning id into original;
  insert into order_items(order_id,product_id,quantity,price_at_purchase,notes,is_prepared)
    values(original,product,3,75,'Sin cebolla',true) returning id into a;
  insert into order_items(order_id,product_id,quantity,price_at_purchase)
    values(original,product,1,25) returning id into b;
  insert into order_item_modifiers(order_item_id,modifier_id,extra_price_applied) values(a,gen_random_uuid(),5);
  insert into order_item_check_selections(order_item_id,group_id,option_id,group_name_applied,option_name_applied,is_selected,default_selected_applied)
    values(a,gen_random_uuid(),gen_random_uuid(),'Ingredientes','Cebolla',false,true);
  insert into order_item_components(order_item_id,product_id,label,quantity,position)
    values(a,product,'Bebida',1,0) returning id into component;
  insert into order_item_component_modifiers(order_item_component_id,modifier_id,extra_price_applied)
    values(component,gen_random_uuid(),10);
  assert kitchen_split_restriction(original) = '';
  update orders set quantity_promotion_discount=10 where id=original;
  assert kitchen_split_restriction(original) like '%descuento%';
  update orders set quantity_promotion_discount=0 where id=original;
  insert into order_modifier_promotion_discounts(order_id) values(original);
  assert kitchen_split_restriction(original) like '%descuento%';
  delete from order_modifier_promotion_discounts where order_id=original;
  update order_items set reward_source='loyalty' where id=a;
  assert kitchen_split_restriction(original) like '%premio%';
  update order_items set reward_source=null where id=a;
  payload := jsonb_build_object(a::text,jsonb_build_object('quantity',3,'price',75,'move',1),
    b::text,jsonb_build_object('quantity',1,'price',25,'move',1));
  foreach invalid in array array[jsonb_set(payload,array[a::text,'move'],'3'),
    jsonb_set(payload,array[a::text,'move'],'-1'),payload - b::text,jsonb_set(payload,array[b::text,'price'],'20')]
  loop
    begin
      perform split_kitchen_order(original,250,'preparing',invalid);
      assert false, 'Invalid selection accepted';
    exception when raise_exception then null;
    end;
  end loop;
  insert into order_payment_movements(order_id) values(original);
  assert kitchen_split_restriction(original) like '%pagos%';
  begin
    perform split_kitchen_order(original,250,'preparing',payload);
    assert false, 'Paid ticket accepted';
  exception when raise_exception then null;
  end;
  delete from order_payment_movements where order_id=original;
  child := split_kitchen_order(original,250,'preparing',payload);
  assert (select total=150 from orders where id=original);
  assert (select total=100 and status='preparing' from orders where id=child);
  assert (select quantity=2 from order_items where id=a);
  assert (select order_id=child from order_items where id=b);
  assert exists(select 1 from order_items i join order_item_components c on c.order_item_id=i.id
    join order_item_component_modifiers m on m.order_item_component_id=c.id
    join order_item_modifiers x on x.order_item_id=i.id
    join order_item_check_selections s on s.order_item_id=i.id
    where i.order_id=child and i.is_prepared and i.notes='Sin cebolla' and i.quantity=1
    and m.extra_price_applied=10 and x.extra_price_applied=5 and not s.is_selected);
  begin
    perform split_kitchen_order(original,250,'preparing',payload);
    assert false, 'Stale request accepted';
  exception when raise_exception then null;
  end;
  assert (select count(*)=1 from kitchen_order_splits where source_order_id=original);
end $$;
rollback;
