import React from 'react';
import { Text } from '../../context/AppZoom';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useBusiness } from '../../context/BusinessContext';
import type { useDeliveryAddress } from '../../hooks/useDeliveryAddress';

interface Props {
  address: ReturnType<typeof useDeliveryAddress>;
  manual: boolean;
  disabled: boolean;
  onSwitch: () => void;
  children: React.ReactNode;
}

export function DeliveryAddressMode({address, manual, disabled, onSwitch, children}: Props) {
  const {theme} = useBusiness();
  const action = {color: theme.primary, paddingVertical: 12, fontWeight: '600' as const};

  const notice = {
    backgroundColor: address.hasError ? '#2A1717' : theme.surface,
    borderColor: address.hasError ? '#7D3030' : theme.border,
  };

  return (
    <View>
      {address.failed && <Text style={[styles.copy, styles.notice, {color: theme.text, backgroundColor: theme.surface, borderColor: theme.border}]}>La búsqueda automática no está disponible. Ingresa tu dirección y elige una colonia.</Text>}
      {!address.editing && address.canSearch && children}
      {(!manual || address.canSearch) && !disabled && (
        <Text accessibilityRole="button" style={action} onPress={onSwitch}>
          {manual ? 'Buscar con Google Maps' : 'Ingresar dirección manualmente'}
        </Text>
      )}
      {manual && !!address.message && (
        <View style={[styles.notice, notice]} accessibilityLiveRegion="polite">
          <View style={styles.row}>
            {address.pending && <ActivityIndicator size="small" color={theme.primary} />}
            <Text style={[styles.copy, {color: address.hasError ? theme.text : theme.textMuted}]}>
              {address.message}
            </Text>
          </View>
          {address.retry && !disabled && (
            <Text accessibilityRole="button" style={[action, styles.retry]} onPress={address.retry}>
              Reintentar validación
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {borderWidth: 1, borderRadius: 12, padding: 14, marginBottom: 14},
  row: {flexDirection: 'row', alignItems: 'center', gap: 8},
  copy: {fontSize: 13, lineHeight: 19, flexShrink: 1},
  retry: {paddingBottom: 0, fontSize: 13},
});
