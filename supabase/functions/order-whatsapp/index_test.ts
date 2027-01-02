import { handle } from './index.ts';
function assert(value: unknown) {
  if (!value) throw new Error('Unexpected WhatsApp request or response');
}
Deno.test('Only authenticated events use the claimed destination and template', async () => {
  const id = 'abcdef12-1234-1234-1234-123456789abc';
  const secret = 'x'.repeat(40);
  const env = {
    WHATSAPP_ORDER_SECRET: secret,
    WHATSAPP_ACCESS_TOKEN: 'test',
    WHATSAPP_PHONE_NUMBER_ID: '123',
    WHATSAPP_PICKUP_TEMPLATE: 'ready',
    WHATSAPP_ARRIVAL_TEMPLATE: 'arrival',
    WHATSAPP_TEMPLATE_LANGUAGE: 'es_MX',
    WHATSAPP_GRAPH_API_VERSION: 'v25.0',
    SUPABASE_URL: 'https://test.invalid',
    SUPABASE_SERVICE_ROLE_KEY: 'test',
  };
  const old = globalThis.fetch;
  const original = new Map(
    Object.keys(env).map((key) => [key, Deno.env.get(key)]),
  );
  for (const [k, v] of Object.entries(env)) Deno.env.set(k, v);
  const request = (token: string) =>
    new Request('https://test.invalid', {
      method: 'POST',
      headers: { 'x-order-secret': token },
      body: JSON.stringify({ orderId: id, phone: '000' }),
    });
  try {
    globalThis.fetch = () => {
      throw new Error('No network');
    };
    assert((await handle(request('bad'))).status === 403);
    for (
      const mode of ['pickup', 'delivery', 'rejected', 'timeout', 'duplicate']
    ) {
      let attempts = 0, finish = '';
      globalThis.fetch = async (input, init) => {
        const url = String(input);
        if (url.endsWith('/rpc/claim_order_whatsapp')) {
          return Response.json(
            mode === 'duplicate' ? [] : [{
              phone: '524171234567',
              kind: mode === 'pickup' ? 'pickup' : 'delivery',
            }],
          );
        }
        const data = JSON.parse(String(init?.body));
        if (init?.method === 'PATCH') {
          assert(data.destination === null);
          finish = data.state;
          return new Response(null, { status: 204 });
        }
        assert(url === 'https://graph.facebook.com/v25.0/123/messages');
        assert(
          data.to === '524171234567' &&
            data.template.name === (mode === 'pickup' ? 'ready' : 'arrival'),
        );
        assert(data.template.components[0].parameters[0].text === 'ABCDEF12');
        attempts++;
        if (mode === 'timeout') throw new Error('timeout');
        if (mode === 'rejected') {
          return Response.json({ error: { code: 123 } }, { status: 400 });
        }
        return Response.json({ messages: [{ id: 'wamid.test' }] });
      };
      await handle(request(secret));
      assert(attempts === (mode === 'duplicate' ? 0 : 1));
      assert(
        finish ===
          ({
            pickup: 'accepted',
            delivery: 'accepted',
            timeout: 'unknown',
            rejected: 'failed',
            duplicate: '',
          } as Record<string, string>)[mode],
      );
    }
  } finally {
    globalThis.fetch = old;
    for (const [key, v] of original) {
      if (v === undefined) Deno.env.delete(key);
      else Deno.env.set(key, v);
    }
  }
});
