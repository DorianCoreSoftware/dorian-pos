// Run from the repository root with Node and @electric-sql/pglite 0.6.4 installed locally.
// Uses a private in-memory database with stubbed auth and promotion functions.
import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
const db=new PGlite()
const stubs=['order_payments','order_payment_movements','order_refunds','invoice_order_links','order_inventory_consumptions','order_modifier_promotion_discounts','loyalty_redemptions','promo_redemptions']
try{
await db.exec(`create role anon;create role authenticated;create schema auth;
create function auth.uid() returns uuid language sql as $$select '00000000-0000-0000-0000-000000000001'::uuid$$;
create table profiles(id uuid,role text,is_active boolean);
insert into profiles values(auth.uid(),'seller',true);
create table products(id uuid primary key default gen_random_uuid(),name text);
create table orders(id uuid primary key default gen_random_uuid(), total numeric, status text, order_source text, fulfillment_type text, customer_name text,customer_phone text,client_request_id uuid,order_kind text default 'sale',quantity_promotion_discount numeric default 0,pricing_promotion_discount numeric default 0);
create table order_items(id uuid primary key default gen_random_uuid(),order_id uuid, product_id uuid,quantity int,price_at_purchase numeric,notes text,is_prepared boolean,prepared_at timestamptz,prepared_by uuid,cooking_method text,reward_source text,created_at timestamptz default now());
create table order_item_modifiers(order_item_id uuid, modifier_id uuid, extra_price_applied numeric);
create table order_item_check_selections(order_item_id uuid,group_id uuid,option_id uuid,group_name_applied text,option_name_applied text,is_selected boolean,default_selected_applied boolean);
create table order_item_components(id uuid primary key default gen_random_uuid(),order_item_id uuid,product_id uuid,component_type text,label text,quantity int,notes text,position int,cooking_method text);
create table order_item_component_modifiers(order_item_component_id uuid,modifier_id uuid,extra_price_applied numeric);
create table event_requests(pos_order_id uuid);
${stubs.map(t=>'create table '+t+'(order_id uuid);').join('')}
create function recalculate_order_quantity_promotions(uuid) returns numeric language sql as $$ select 0::numeric $$;
create function recalculate_order_pricing_promotions(uuid) returns numeric language sql as $$ select 0::numeric $$;`)
await db.exec(fs.readFileSync('supabase/migrations/20261230120000_split_kitchen_order.sql','utf8'))
await db.exec(fs.readFileSync('supabase/migrations/20261230130000_kitchen_split_restriction.sql','utf8'))
await db.exec(fs.readFileSync('supabase/tests/split_kitchen_order.sql','utf8'))
console.log('PASS split tests')
}catch(e){console.log(e.message,e.where);process.exitCode=1}
await db.close()
