import React, { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useBusiness } from '../context/BusinessContext';
import { alertRpc } from '../services/orderWhatsApp';

export function WhatsAppConsent({ delivery, checked, toggle, phone, onPhone }: {
  delivery: boolean;
  checked: boolean;
  toggle: (enabled: boolean) => void;
  phone?: string;
  onPhone?: (phone: string) => void;
}) {
  const { theme } = useBusiness();
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    let active = true;
    void alertRpc<boolean>('order_whatsapp_enabled').then((ok) => {
      if (active) setAvailable(ok === true);
    });
    return () => {
      active = false;
    };
  }, []);
  if (!available) return null;
  const event = delivery
    ? 'cuando llegue el repartidor'
    : 'cuando el pedido esté listo para recoger';
  return (
    <View style={{ gap: 8, marginVertical: 10 }}>
      <Pressable
        accessibilityRole='checkbox'
        accessibilityState={{ checked }}
        onPress={() => toggle(!checked)}
        style={{
          flexDirection: 'row',
          gap: 10,
          alignItems: 'center',
          padding: 12,
          borderRadius: 14,
          backgroundColor: theme.surfaceAlt,
          borderWidth: 1,
          borderColor: checked ? theme.primary : theme.border,
        }}
      >
        <Text style={{ color: theme.primary, fontSize: 20 }}>
          {checked ? '☑' : '☐'}
        </Text>
        <Text style={{ color: theme.text, flex: 1, lineHeight: 20 }}>
          {onPhone
            ? 'El cliente autorizó recibir un WhatsApp'
            : 'Quiero recibir un WhatsApp'} {event}. Solo para este pedido.
        </Text>
      </Pressable>
      {checked && onPhone && (
        <>
          <TextInput
            accessibilityLabel='WhatsApp del cliente'
            value={phone}
            keyboardType='phone-pad'
            placeholder='WhatsApp · 10 dígitos'
            placeholderTextColor={theme.textMuted}
            style={{
              color: theme.text,
              backgroundColor: theme.surfaceAlt,
              borderRadius: 12,
              padding: 12,
            }}
            onChangeText={(s) =>
              onPhone(s.replace(/\D/g, '').replace(/^52(?=\d{10}$)/, ''))}
          />
          {!/^\d{10}$/.test(phone ?? '') && (
            <Text style={{ color: theme.textMuted }}>
              Escribe 10 dígitos o desmarca el aviso para continuar.
            </Text>
          )}
        </>
      )}
    </View>
  );
}

export function ArrivalNotification({ id }: { id: string }) {
  const { theme } = useBusiness();
  const [state, setState] = useState<string | null>(null);
  const [refreshKey, reload] = useState(0);
  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function refresh(attempt = 0) {
      const status = await alertRpc<string>('driver_whatsapp_arrival', {
        p_order: id,
        p_notify: false,
      });
      if (!active) return;
      setState(
        attempt >= 6 && (status === 'queued' || status === 'sending')
          ? 'unknown'
          : status,
      );
      if ((status === 'queued' || status === 'sending') && attempt < 6) {
        timer = setTimeout(() => refresh(attempt + 1), 3000);
      }
    }
    void refresh();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [id, refreshKey]);
  if (!state) return null;
  const pending = ['queued', 'sending', 'submitting'].includes(state);
  return (
    <Pressable
      accessibilityRole='button'
      disabled={state !== 'waiting'}
      onPress={async () => {
        setState('submitting');
        const result = await alertRpc<string>('driver_whatsapp_arrival', {
          p_order: id,
          p_notify: true,
        });
        setState(result ?? 'unknown');
        if (result === 'queued' || result === 'sending') reload((n) => n + 1);
      }}
      style={{
        borderColor: theme.primary,
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
        marginTop: 12,
      }}
    >
      <Text
        style={{ textAlign: 'center', fontWeight: '700', color: theme.primary }}
      >
        {state === 'waiting'
          ? 'Ya llegué · Avisar por WhatsApp'
          : state === 'accepted'
          ? 'Aviso aceptado por WhatsApp'
          : pending
          ? 'Procesando aviso…'
          : 'Aviso sin confirmar. Contacta al cliente.'}
      </Text>
    </Pressable>
  );
}
