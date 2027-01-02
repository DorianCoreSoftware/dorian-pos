// Only pg_net may invoke this endpoint. The caller cannot supply a phone or template.
const env = (name: string) => Deno.env.get(name)?.trim() ?? '';

async function database(path: string, method: string, body: object) {
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  const response = await fetch(env('SUPABASE_URL') + '/rest/v1/' + path, {
    method,
    headers: {
      apikey: key,
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error('Database operation failed');
  return response;
}

export async function handle(request: Request): Promise<Response> {
  const secret = env('WHATSAPP_ORDER_SECRET');
  if (
    request.method !== 'POST' || secret.length < 32 ||
    request.headers.get('x-order-secret') !== secret
  ) {
    return new Response(null, { status: 403 });
  }
  const id = (await request.json().catch(() => null))?.orderId;
  if (
    typeof id !== 'string' ||
    !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)
  ) {
    return new Response(null, { status: 400 });
  }
  try {
    const claim = await database('rpc/claim_order_whatsapp', 'POST', {
      p_order: id,
    });
    const [job] = await claim.json();
    if (!job) return new Response(null, { status: 204 });
    const token = env('WHATSAPP_ACCESS_TOKEN');
    const sender = env('WHATSAPP_PHONE_NUMBER_ID');
    const version = env('WHATSAPP_GRAPH_API_VERSION');
    const name = env(
      job.kind === 'pickup'
        ? 'WHATSAPP_PICKUP_TEMPLATE'
        : 'WHATSAPP_ARRIVAL_TEMPLATE',
    );
    let state = 'failed';
    let error: string | null = 'configuration';
    let providerId = null;
    if (
      token && /^\d+$/.test(sender) && /^v\d+\.\d+$/.test(version) && name &&
      /^52\d{10}$/.test(job.phone)
    ) {
      try {
        const response = await fetch(
          'https://graph.facebook.com/' + version + '/' + sender + '/messages',
          {
            method: 'POST',
            signal: AbortSignal.timeout(8000),
            headers: {
              Authorization: 'Bearer ' + token,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              messaging_product: 'whatsapp',
              to: job.phone,
              type: 'template',
              template: {
                name,
                language: {
                  code: env('WHATSAPP_TEMPLATE_LANGUAGE') || 'es_MX',
                },
                components: [{
                  type: 'body',
                  parameters: [{
                    type: 'text',
                    text: id.slice(0, 8).toUpperCase(),
                  }],
                }],
              },
            }),
          },
        );
        const data = await response.json();
        providerId = response.ok ? data.messages?.[0]?.id ?? null : null;
        state = providerId
          ? 'accepted'
          : response.ok || response.status >= 500
          ? 'unknown'
          : 'failed';
        error = providerId ? null : String(data.error?.code ?? response.status);
      } catch {
        // The provider might already have accepted the message. Never blindly retry.
        state = 'unknown';
        error = 'network';
      }
    }
    await database(
      'order_whatsapp_alerts?order_id=eq.' + id + '&state=eq.sending',
      'PATCH',
      {
        state,
        provider_id: providerId,
        error_code: error,
        destination: null,
        finished_at: new Date().toISOString(),
      },
    );
    return new Response(null, { status: state === 'accepted' ? 204 : 502 });
  } catch {
    return new Response(null, { status: 500 });
  }
}

if (import.meta.main) Deno.serve(handle);
