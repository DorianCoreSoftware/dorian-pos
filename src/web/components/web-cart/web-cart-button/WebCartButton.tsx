import React from 'react';

import {
  Pressable, useWindowDimensions,
  Text,
  View,
} from 'react-native';

import styles, {
  setBrandPrimaryColor,
} from './WebCartButton.styles';
import { useBusiness } from '../../../../context/BusinessContext';
import { useCurrency } from '../../../../hooks/useCurrency';

interface WebCartButtonProps {
  totalItems: number;
  total: number;
  onPress: () => void;
}

export default function WebCartButton({
  totalItems,
  total,
  onPress,
}: WebCartButtonProps) {
  const {
    formatCurrency,
  } = useCurrency();

  const { width } = useWindowDimensions();
  const {
    theme,
  } = useBusiness();

  setBrandPrimaryColor(
    theme.primary,
  );

  if (
    totalItems <= 0
  ) {
    return null;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        width < 600 && { left: 12, right: 12, bottom: 12, minWidth: 0 },
        pressed &&
          styles.buttonPressed,
      ]}
    >
      <View>
        <Text style={[styles.title, {color: theme.onPrimary}]}>
          Ver carrito
        </Text>

        <Text style={[styles.subtitle, {color: theme.onPrimary}]}>
          {totalItems}{' '}
          {totalItems === 1
            ? 'producto'
            : 'productos'}
        </Text>
      </View>

      <Text style={[styles.total, {color: theme.onPrimary}]}>
        {formatCurrency(total)}
      </Text>
    </Pressable>
  );
}
