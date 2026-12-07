alter table public.products
  add column if not exists menu_note text;

comment on column public.products.menu_note is
  'Nota visible para el cliente en menú web/POS antes de configurar el producto.';
