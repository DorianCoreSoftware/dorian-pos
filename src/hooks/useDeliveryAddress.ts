import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { DeliveryDetails } from '../types/delivery';
import { DeliveryQuote } from '../services/deliveryService';

let retryAt = 0;

function missingFunction(code?: string) {
  return code === 'PGRST202' || code === '42883';
}

export function useDeliveryAddress(active: boolean, address: DeliveryDetails) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [attempt, retry] = useState(0);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState(false);
  const [result, setResult] = useState<{key: string; quote?: DeliveryQuote; error?: string; retryable?: boolean}>();
  const unavailable = useCallback(() => {
    retryAt = Date.now() + 60000;
    setFailed(true);
    setManual(true);
  }, []);

  useEffect(() => {
    if (!active) {
      setManual(false);
      setEnabled(null);
      setFailed(false);
      return;
    }
    let current = true;
    setFailed(Date.now() < retryAt);
    if (Date.now() < retryAt) setManual(true);
    supabase.rpc('google_places_enabled').then(({data, error}) => {
      // Older deployments used Google by default, before the settings RPC existed.
      if (current) setEnabled(error ? missingFunction(error.code) : data === true);
    });
    return () => { current = false; };
  }, [active]);

  useEffect(() => {
    if (!failed) return;
    const timer = setTimeout(() => setFailed(false), Math.max(0, retryAt - Date.now()));
    return () => clearTimeout(timer);
  }, [failed]);

  const { street, exteriorNumber, neighborhood, postalCode, latitude, longitude } = address;
  const editing = manual || failed || enabled === false;
  const key = active && editing && latitude === null && longitude === null &&
    street.trim() && exteriorNumber.trim() && neighborhood.trim() && /^\d{5}$/.test(postalCode)
    ? JSON.stringify({street, exteriorNumber, neighborhood, postalCode}) : '';

  useEffect(() => {
    setResult(undefined);
    if (!key) return;
    let current = true;
    const timer = setTimeout(async () => {
      try {
        const {data, error} = await supabase.rpc('quote_delivery_address', {p_delivery: JSON.parse(key)});
        if (!current) return;
        const row = data?.[0];
        if (error || !row) {
          console.warn('[delivery] quote_delivery_address', error?.code || 'empty_response');
          if (missingFunction(error?.code) || error?.code === '42501') {
            setResult({key, error: 'El negocio aún no tiene habilitada la validación manual. Elige otra forma de entrega o consulta al negocio.'});
            return;
          }
          throw error;
        }
        if (!row.available) {
          setResult({key, error: 'No hay cobertura manual para esa colonia y código postal.'});
          return;
        }
        setResult({key, quote: {available: true, distanceKm: null, zoneId: row.zone_id,
          zoneName: row.zone_name, extraFee: Number(row.extra_fee)}});
      } catch {
        if (current) setResult({key, retryable: true, error: 'No se pudo validar la cobertura. Revisa la conexión e intenta de nuevo.'});
      }
    }, 450);
    return () => { current = false; clearTimeout(timer); };
  }, [key, attempt]);

  const current = result?.key === key ? result : undefined;
  const pending = !!key && !current;
  const message = !key
    ? (!street.trim() || !exteriorNumber.trim() ? 'Completa la calle y el número exterior para validar el envío.' : undefined)
    : pending ? 'Validando cobertura…' : current?.error;

  return {
    retry: current?.retryable ? () => retry(value => value + 1) : undefined,
    editing, setManual, unavailable, failed, canSearch: enabled && !failed,
    quote: current?.quote, pending, message, hasError: !!current?.error,
    buttonLabel: !key ? 'Completa la dirección'
      : pending ? 'Validando cobertura…' : 'Cobertura sin confirmar',
  };
}
