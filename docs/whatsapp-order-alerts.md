# Avisos de pedido por WhatsApp

Un aviso opcional por pedido nuevo, independiente del consentimiento de marketing. Web usa el número capturado. En POS se confirma autorización y se captura o verifica el número de 10 dígitos de México. El celular del POS se guarda únicamente en la cola para este aviso. No se requieren IA ni permisos de ubicación.

## Plantillas para Meta

Solicitar dos plantillas de utilidad en la cuenta de WhatsApp Business Platform del negocio. Usar un parámetro posicional de texto en el cuerpo, por ejemplo ABCD1234. Verificar el idioma aprobado y la tarifa vigente por país con Meta.

- dorian_recoger — «Tu pedido #{{1}} está listo para recoger. Te esperamos en el mostrador.»
- dorian_llegada — «El repartidor de tu pedido #{{1}} ya llegó a tu domicilio. Por favor, sal a recibirlo.»

## Configuración por proyecto

1. Probar primero en desarrollo con el número de pruebas de Meta y un destinatario autorizado. Aplicar la migración 20261230230000_whatsapp_order_alerts.sql mediante el flujo normal del proyecto. Requiere Vault, pg_net y pg_cron.
2. En los secretos de Supabase Edge Functions configurar WHATSAPP_ACCESS_TOKEN con permiso de mensajería, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_GRAPH_API_VERSION (versión vigente con prefijo v), WHATSAPP_PICKUP_TEMPLATE, WHATSAPP_ARRIVAL_TEMPLATE, WHATSAPP_TEMPLATE_LANGUAGE (por defecto es_MX) y WHATSAPP_ORDER_SECRET (valor aleatorio exclusivo de al menos 32 caracteres). Los tres primeros pueden estar compartidos con la integración de IA. Nunca usar EXPO_PUBLIC para estos valores.
3. Desplegar desde el repositorio con `supabase functions deploy order-whatsapp --project-ref <ref>`. La función autentica pg_net mediante x-order-secret en lugar del JWT de usuario. No acepta destinatarios enviados por el cliente.
4. En Vault comprobar project_url con la URL HTTPS de ese proyecto sin rutas. Como último paso crear whatsapp_order_secret con el mismo secreto de la función. Esto habilita la casilla en las nuevas aperturas. Retirar ese secreto de Vault para detener nuevas altas y despachos. Los envíos ya procesados no se pueden retirar.
5. Publicar el cliente web y actualizar las apps POS y de reparto. El número público de contacto del negocio por sí solo no autoriza el envío automático.

## Comprobaciones

- Sin autorización no hay alta ni aviso. Si falla el alta, conservar el pedido y avisar al usuario. El consentimiento se registra después de crear el pedido y requiere su clave de solicitud.
- Para recoger, pasar de preparación a listo. Repetir el cambio no debe duplicar el envío.
- Para domicilio, el estado listo no avisa al cliente. Desde la cuenta del repartidor asignado pulsar «Ya llegué» al estar en el domicilio. La acción no cobra ni marca entregado. Esperar la aceptación antes de finalizar. Un pedido ya cancelado o finalizado no se despacha.
- Revisar en SQL Editor con acceso administrativo `select event,state,error_code,count(*) from public.order_whatsapp_alerts group by 1,2,3;`. accepted significa aceptación por Meta. La entrega o lectura requiere eventos de estado del proveedor. No se reintenta un envío incierto. La cola elimina el teléfono tras la respuesta, cancelación o caducidad.
- Pruebas locales sin llamadas a Meta: `deno test --allow-env supabase/functions/order-whatsapp/index_test.ts`. Para SQL instalar @electric-sql/pglite@0.6.4 en un directorio temporal, copiar allí tests/whatsapp-flow.mjs y ejecutar ese archivo con Node desde la raíz del repositorio. El banco de pruebas simula Auth, Vault, cron y pg_net. No ejecutar el SQL de prueba en un proyecto real.
