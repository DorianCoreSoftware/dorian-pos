import React, {useEffect, useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Text} from '../../context/AppZoom';
import {useBusiness} from '../../context/BusinessContext';
import {supabase} from '../../services/supabase';
import type {KitchenOrder} from '../../types';

interface Props {
  order: KitchenOrder;
  localReason: string;
  onPress: () => void;
}

export function SplitOrderButton({order, localReason, onPress}: Props) {
  const {theme} = useBusiness();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{order: KitchenOrder; reason: string; failed: boolean}>();

  useEffect(() => {
    setResult(undefined);
    if (localReason) return;
    let current = true;
    async function check() {
      try {
        const {data, error} = await supabase.rpc('kitchen_split_restriction', {p_order_id: order.id});
        if (error || typeof data !== 'string') throw error;
        if (current) setResult({order, reason: data, failed: false});
      } catch {
        if (current) setResult({order, reason: 'No se pudo verificar el pedido.', failed: true});
      }
    }
    void check();
    return () => {current = false;};
  }, [order, localReason, attempt]);

  const verified = result?.order === order ? result : undefined;
  const reason = localReason || (verified?.reason ?? 'Verificando pedido…');
  const disabled = !!reason;
  return (
    <View>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{disabled}}
        accessibilityHint={reason} disabled={disabled} onPress={onPress}
        style={[styles.button, {backgroundColor: theme.surfaceAlt, borderColor: theme.border}]}>
        <Text style={[styles.label, {color: disabled ? theme.textMuted : theme.primary}]}>Dividir pedido</Text>
      </TouchableOpacity>
      {disabled && <Text accessibilityLiveRegion="polite" style={[styles.reason, {color: theme.textMuted}]}>{reason}</Text>}
      {!localReason && verified?.failed && (
        <Text accessibilityRole="button" style={[styles.reason, {color: theme.primary}]}
          onPress={() => setAttempt(n => n + 1)}>Reintentar verificación</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 11, borderWidth: 1},
  label: {fontSize: 14, fontWeight: '800'},
  reason: {marginTop: 6, fontSize: 13, lineHeight: 18, textAlign: 'center'},
});
