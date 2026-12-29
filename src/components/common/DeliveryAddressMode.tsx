import React from 'react';
import { Text, View } from 'react-native';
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

  return (
    <View>
      {address.failed && <Text>La búsqueda automática no está disponible.</Text>}
      {!address.editing && address.canSearch && children}
      {(!manual || address.canSearch) && !disabled && (
        <Text accessibilityRole="button" style={action} onPress={onSwitch}>
          {manual ? 'Buscar con Google Maps' : 'Ingresar dirección manualmente'}
        </Text>
      )}
      {manual && !!address.message && <Text>{address.message}</Text>}
      {manual && address.retry && !disabled && (
        <Text accessibilityRole="button" style={action} onPress={address.retry}>
          Reintentar validación
        </Text>
      )}
    </View>
  );
}
