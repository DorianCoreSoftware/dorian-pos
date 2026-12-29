# Entrega manual en POS y web

## Activación por negocio

1. Aplica la migración `20261215120000_manual_delivery.sql` en una instancia de prueba. La migración verifica las funciones de pedidos y guardado existentes. Si sus definiciones difieren, revisa el error antes de desplegar.
2. Actualiza las funciones `ai-order-agent` y `new-web-order-push`, el POS y la web.
3. En la administración de reparto, edita cada zona y llena **Cobertura manual** con una línea por colonia. Escribe cinco dígitos, un espacio y el nombre completo, por ejemplo `12345 Centro`. El ejemplo es ilustrativo. Guarda y comprueba las tarifas.
4. En **Ubicación del negocio** puedes apagar el buscador de Google Maps. Por defecto queda encendido.

Autoriza únicamente colonias con cobertura completa. La validación usa los datos declarados por el cliente y no verifica la ubicación física. Conserva los acentos en los nombres. La comparación ignora mayúsculas y espacios exteriores. Sin coincidencia única en zonas activas, el pedido manual queda bloqueado. El costo es el precio base de entrega más el cargo extra de la zona. Las direcciones guardadas se vuelven a cotizar.

## Comprobaciones previas al despliegue

Ejecuta `supabase/tests/manual_delivery.sql` en una base de prueba. Después verifica en POS y web una dirección de Google, una manual autorizada y otra fuera de cobertura. Cambia la colonia después de cotizar y comprueba que se deshabilita la confirmación. Prueba guardar y volver a usar el domicilio, editar desde Cocina y revisar en ticket y reparto la calle, números, colonia y referencias. Comprueba el mismo total en un borrador de IA.

Ante errores de Places, la captura manual queda disponible y el buscador se puede volver a elegir después de un minuto. La cotización y el registro siguen requiriendo conexión con Supabase.
