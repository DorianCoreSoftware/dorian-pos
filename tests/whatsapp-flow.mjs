import { PGlite } from '@electric-sql/pglite';
import fs from 'node:fs';
const db = new PGlite();
await db.exec(`
create role anon; create role authenticated; create role service_role;
create schema auth; create schema net;create schema vault;
create schema cron; create function cron.schedule(text,text,text) returns bigint language sql as $$select 1::bigint$$;
create table vault.decrypted_secrets(name text,decrypted_secret text);
create table public.orders(id uuid primary key,client_request_id uuid,status text,order_source text,customer_phone text,driver_id uuid,fulfillment_type text,created_at timestamptz default now());
create table public.profiles(id uuid,role text,is_active boolean);
create function auth.uid() returns uuid language sql as $$select current_setting('app.test_uid',true)::uuid$$;
create table net.requests(body jsonb);
create function net.http_post(url text,headers jsonb,body jsonb,timeout_milliseconds int) returns bigint language plpgsql as $$begin insert into net.requests values(body);return 1;end$$;
`);
await db.exec(
  fs.readFileSync(
    'supabase/migrations/20261230230000_whatsapp_order_alerts.sql',
    'utf8',
  ).replace('create extension if not exists pg_net;', '').replace(
    'create extension if not exists pg_cron;',
    '',
  ),
);
await db.exec(fs.readFileSync('tests/whatsapp-flow.sql', 'utf8'));
console.log('PASS');
await db.close();
