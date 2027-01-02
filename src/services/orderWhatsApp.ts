import { supabase } from './supabase';

export async function alertRpc<T>(
  name: string,
  args: Record<string, string | boolean> = {},
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const { data, error } = await supabase.rpc(name, args).abortSignal(
      controller.signal,
    );
    return error ? null : data as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function registerWhatsApp(
  order: string,
  request: string,
  phone: string,
) {
  return alertRpc<boolean>('opt_in_order_whatsapp', {
    p_order: order,
    p_request: request,
    p_phone: phone,
  });
}
