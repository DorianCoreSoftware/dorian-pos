-- Initial coverage only. Use once after acambaro.sql on Kong Burger development.
-- Preserve fees, distance ranges, paused zones and previous assignments.
with candidates(cp, settlement, lo, hi) as (values
  ('38630', 'Benjamín Méndez', 0, 2.5),
  ('38650', 'Chicoazen', 0, 2.5),
  ('38653', 'El Capulín', 0, 2.5),
  ('38612', 'El Vergel', 0, 2.5),
  ('38680', 'Emilio Carranza', 0, 2.5),
  ('38664', 'Enrique Velasco Ibarra', 2.5, 4.5),
  ('38600', 'Independencia', 0, 2.5),
  ('38683', 'La Cañada', 2.5, 4.5),
  ('38613', 'La Vega', 0, 2.5),
  ('38613', 'La Vega del Socorro', 0, 2.5),
  ('38640', 'Las Arboledas', 0, 2.5),
  ('38610', 'Loma Bonita', 0, 2.5),
  ('38650', 'Lomas Verdes', 0, 2.5),
  ('38650', 'Los Pinos', 0, 2.5),
  ('38674', 'Los Sauces', 2.5, 4.5),
  ('38683', 'Luis Echeverría', 2.5, 4.5),
  ('38672', 'Paraíso Dorado', 0, 2.5),
  ('38750', 'Paredones', 4.5, 6.5),
  ('38620', 'Rancho Grande', 0, 2.5),
  ('38612', 'Real del Puente', 0, 2.5)
), matches as (
  select z.id, c.cp || ' ' || a.delivery_name as line,
    count(*) over (partition by c.cp,c.settlement) as hits
  from candidates c join public.delivery_area_catalog a
    on a.postal_code=c.cp and a.settlement=c.settlement
  join public.delivery_zones z on z.min_distance_km=c.lo and z.max_distance_km=c.hi and z.is_active
  where not exists (
    select 1 from public.delivery_zones other,
      lateral regexp_split_to_table(other.manual_areas,E'\n') area
    where lower(trim(area))=lower(c.cp || ' ' || a.delivery_name)
  )
), additions as (
  select id,string_agg(line,E'\n' order by line) as lines
  from matches where hits=1 group by id
)
update public.delivery_zones z
set manual_areas=concat_ws(E'\n',nullif(rtrim(z.manual_areas,E'\r\n'),''),a.lines)
from additions a where z.id=a.id
returning z.name,z.extra_fee,z.manual_areas;
