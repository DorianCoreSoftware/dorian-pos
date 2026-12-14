-- DorianCore - Configuración avanzada del menú PDF

alter table public.menu_pdf_category_order
  add column if not exists is_visible boolean not null default true;

create table if not exists public.menu_pdf_product_order (
  product_id uuid primary key
    references public.products(id)
    on delete cascade,
  category_id uuid not null
    references public.categories(id)
    on delete cascade,
  position integer not null default 0,
  show_image boolean not null default true,
  updated_at timestamptz not null default now()
);

create index if not exists
  menu_pdf_product_order_category_position_idx
on public.menu_pdf_product_order(category_id, position);

alter table public.menu_pdf_product_order
  enable row level security;

drop policy if exists
  "menu_pdf_product_order_public_read"
on public.menu_pdf_product_order;

create policy
  "menu_pdf_product_order_public_read"
on public.menu_pdf_product_order
for select
to anon, authenticated
using (true);

drop policy if exists
  "menu_pdf_product_order_authenticated_write"
on public.menu_pdf_product_order;

create policy
  "menu_pdf_product_order_authenticated_write"
on public.menu_pdf_product_order
for all
to authenticated
using (true)
with check (true);

grant select
on public.menu_pdf_product_order
to anon, authenticated;

grant insert, update, delete
on public.menu_pdf_product_order
to authenticated;
