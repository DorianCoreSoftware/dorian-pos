import React, {useRef, useState} from 'react';
import {ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {Text} from '../../context/AppZoom';
import {useBusiness} from '../../context/BusinessContext';
import {useCurrency} from '../../hooks/useCurrency';
import {isDeliveryProduct} from '../../Utils/delivery';
import {getOrderTrackingCode} from '../../Utils/orderTracking';
import {supabase} from '../../services/supabase';
import type {KitchenOrder, KitchenOrderItem} from '../../types';

interface Props {
  order: KitchenOrder;
  onClose: () => void;
  onSplit: (id: string) => void;
}

function description(item: KitchenOrderItem) {
  return [
    item.cooking_method === 'air_fryer' ? 'Freidora de aire' : item.cooking_method === 'oil' ? 'Aceite' : '',
    ...item.modifiers.map(m => m.name),
    ...(item.productChecks ?? []).filter(c => c.isSelected !== (c.defaultSelected ?? true))
      .map(c => (c.isSelected ? 'Con ' : 'Sin ') + c.optionName),
    ...(item.components ?? []).map(c => [c.label, c.products?.name, ...c.modifiers.map(m => m.name), c.notes]
      .filter(Boolean).join(' · ')),
    item.notes,
  ].filter(Boolean).join(' · ');
}

export function SplitOrderModal({order, onClose, onSplit}: Props) {
  const {theme} = useBusiness();
  const {formatCurrency} = useCurrency();
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const lock = useRef(false);
  const total = Math.round(Number(order.total) * 100);
  const lines = order.order_items;
  const price = (line: KitchenOrderItem) => Math.round(Number(line.price_at_purchase) * 100);
  const moved = lines.reduce((sum, line) => sum + (amounts[line.id] ?? 0) * price(line), 0);
  const gross = lines.reduce((sum, line) => sum + line.quantity * price(line), 0);
  const remaining = lines.some(line => !isDeliveryProduct(line.products) && line.quantity > (amounts[line.id] ?? 0));
  const blocked = total !== gross || lines.some(line => line.reward_source);
  const valid = !blocked && moved > 0 && moved < total && remaining;
  const title = [s.bold, {color: theme.text}];
  const muted = {color: theme.textMuted, fontSize: 13};
  const money = (cents: number) => formatCurrency(cents / 100);

  async function confirm() {
    if (lock.current || !valid) return;
    lock.current = true;
    setSaving(true);
    setError('');
    try {
      const {data, error: failure} = await supabase.rpc('split_kitchen_order', {
        p_order_id: order.id,
        p_expected_total: order.total,
        p_expected_status: order.status,
        p_lines: Object.fromEntries(lines.map(line => [line.id, {
          quantity: line.quantity, price: line.price_at_purchase, move: amounts[line.id] ?? 0,
        }])),
      });
      if (failure || !data) {
        setError(failure?.code === 'P0001' ? failure.message : 'No se confirmó la división. Revisa los folios en Cocina antes de reintentar.');
      } else {
        onSplit(data);
        return;
      }
    } catch {
      setError('Revisa la conexión y los folios en Cocina antes de reintentar.');
    }
    lock.current = false;
    setSaving(false);
  }

  return (
    <Modal visible transparent animationType="fade" onRequestClose={() => {if (!lock.current) onClose();}}>
      <View style={s.backdrop}>
        <View style={[s.panel, {backgroundColor: theme.surface, borderColor: theme.border}]}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
            <Text style={[title, {fontSize: 20}]}>Dividir #{getOrderTrackingCode(order.id)}</Text>
            <Text style={muted}>Elige cuántas unidades pasar al nuevo folio. Los dos pedidos se cobrarán por separado.</Text>
            {order.fulfillmentType === 'delivery' && (
              <Text style={{color: theme.warning}}>El envío queda en el original. El nuevo pedido será para recoger.</Text>
            )}
            {order.orderSource === 'web' && (
              <Text style={muted}>El cliente conservará el seguimiento del original. El nuevo folio será del POS.</Text>
            )}
            {lines.map(line => {
              const count = amounts[line.id] ?? 0;
              const shipping = isDeliveryProduct(line.products);
              const name = line.products?.name ?? 'Producto';
              const details = description(line);
              return (
                <View key={line.id} style={[s.item, {borderColor: count ? theme.primary : theme.border}]}>
                  <Text style={title}>{line.quantity} × {name}</Text>
                  {!!details && <Text style={muted}>{details}</Text>}
                  {shipping ? <Text style={muted}>Envío · {money(price(line) * line.quantity)}</Text> : (
                    <View style={s.row}>
                      <Text style={[muted, {flex: 1}]}>{money(price(line))} c/u</Text>
                      {[-1, 0, 1].map(step => {
                        if (!step) return <Text key={step} style={title}>{count}</Text>;
                        const disabled = saving || blocked || count + step < 0 || count + step > line.quantity;
                        return (
                          <Pressable key={step} accessibilityRole="button" disabled={disabled}
                            accessibilityLabel={(step < 0 ? 'Quitar ' : 'Mover ') + name}
                            onPress={() => {
                              setError('');
                              setAmounts(prev => ({...prev, [line.id]: count + step}));
                            }}
                            style={[s.step, {backgroundColor: theme.surfaceAlt, opacity: disabled ? 0.4 : 1}]}>
                            <Text style={{color: theme.primary, fontSize: 20}}>{step < 0 ? '−' : '+'}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  )}
                </View>
              );
            })}
            <View accessibilityLiveRegion="polite" style={{gap: 6}}>
              <Text style={title}>Original · {money(total - moved)}</Text>
              <Text style={[s.bold, {color: theme.primary}]}>Nuevo · {money(moved)}</Text>
            </View>
            {blocked ? <Text style={{color: theme.warning}}>No se pueden dividir pedidos con premios o descuentos.</Text>
              : !remaining && <Text style={{color: theme.warning}}>Deja al menos un producto en el original.</Text>}
            {!!error && <Text accessibilityRole="alert" style={{color: theme.danger}}>{error}</Text>}
            <Pressable accessibilityRole="button" disabled={!valid || saving} onPress={confirm}
              style={[s.action, {backgroundColor: theme.primary, opacity: valid ? 1 : 0.4}]}>
              {saving ? <ActivityIndicator color={theme.onPrimary}/> :
                <Text style={[s.bold, {color: theme.onPrimary}]}>Confirmar división</Text>}
            </Pressable>
            <Pressable accessibilityRole="button" disabled={saving} onPress={onClose} style={s.action}>
              <Text style={title}>Cancelar</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: {flex: 1, backgroundColor: '#000A', justifyContent: 'center', alignItems: 'center', padding: 16},
  panel: {width: '100%', maxWidth: 500, maxHeight: '94%', borderWidth: 1, borderRadius: 20, overflow: 'hidden'},
  content: {padding: 18, gap: 12},
  item: {borderRadius: 12, borderWidth: 1, padding: 12, gap: 6},
  row: {flexDirection: 'row', gap: 12, alignItems: 'center'},
  bold: {fontSize: 15, fontWeight: '800'},
  step: {minWidth: 44, minHeight: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center'},
  action: {padding: 13, borderRadius: 12, alignItems: 'center'},
});
