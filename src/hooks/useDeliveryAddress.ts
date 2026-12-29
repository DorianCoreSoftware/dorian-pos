import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { DeliveryDetails } from '../types/delivery';
import { DeliveryQuote } from '../services/deliveryService';

let retryAt = 0;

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
      if (current) setEnabled(!error && data === true);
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
        if (error || !row) throw error;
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

  return { retry: result?.retryable ? () => retry(value => value + 1) : undefined,
    editing, setManual, unavailable, failed, canSearch: enabled && !failed,
    quote: result?.key === key ? result?.quote : undefined,
    message: !key ? 'Completa calle, número exterior, colonia y código postal de 5 dígitos para validar la cobertura.'
      : result?.key === key ? result.error : 'Validando cobertura…' };
}
