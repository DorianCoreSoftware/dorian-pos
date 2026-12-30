import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View, useWindowDimensions} from 'react-native';
import {Text, useAppZoom} from '../../context/AppZoom';
import {useBusiness} from '../../context/BusinessContext';
import type {KitchenOrder, OrderPaymentState} from '../../types';

interface Props {
  width: number;
  height: number;
  order: KitchenOrder;
  code: string;
  status: string;
  total: string;
  payment?: OrderPaymentState['status'];
  selected: boolean;
  children: React.ReactNode;
  renderDetails: () => React.ReactNode;
  action: React.ReactNode;
}

export function KitchenCard({
  width, height, order, code, status, total, payment, selected, children, renderDetails, action,
}: Props) {
  const [details, setDetails] = useState(false);
  const {theme} = useBusiness();
  const {scale} = useAppZoom();
  const {fontScale} = useWindowDimensions();
  // Short landscape screens need the entire card to scroll, including actions.
  const compact = height < 290 * scale * fontScale;
  const time = new Date(order.created_at).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
  const name = order.customerName || order.deliveryDetails?.customerName;
  const statusColor = order.status === 'ready' ? '#92DEA1'
    : order.status === 'preparing' ? '#FFCB75' : order.status === 'on_the_way' ? '#98CEFF' : theme.text;
  const paymentLabel = payment === 'paid' ? 'Pagado' : payment === 'partial' ? 'Parcial'
    : payment === 'credit' ? 'A favor' : '';
  const heading = (
    <View style={s.heading}>
      <View style={s.row}>
        <Text style={[s.code, {color: theme.primary}]}>#{code}</Text>
        <Text style={s.time}>{time}</Text>
      </View>
      <View style={s.row}>
        <Text style={[s.status, {color: statusColor}]}>{status}</Text>
        <Text style={s.mode}>{order.orderSource === 'web' ? 'WEB' : 'POS'} · {order.fulfillmentType === 'delivery' ? 'Domicilio' : 'Recoger'}</Text>
      </View>
    </View>
  );
  const footer = (
    <View style={s.footer}>
      <Pressable accessibilityRole="button" onPress={() => setDetails(current => !current)}
        style={[s.toggle, {borderColor: theme.border}]}>
        <Text style={[s.label, {color: theme.text}]}>{details ? 'Productos' : 'Detalles'}</Text>
      </Pressable>
      <View style={{flex: 1}}>{action}</View>
    </View>
  );
  return (
    <View style={[s.card, {width, height, borderColor: selected ? theme.primary : theme.border}]}>
      {!compact && heading}
      <ScrollView key={details ? 'details' : 'items'} nestedScrollEnabled
        style={{flex: 1}} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        {compact && heading}
        <View style={s.row}>
          {!!name && <Text style={s.customer} numberOfLines={details ? undefined : 1}>{name}</Text>}
          <Text style={s.total}>{total}{paymentLabel ? ' · ' + paymentLabel : ''}</Text>
        </View>
        {order.orderSource === 'web' && !!order.requestedPaymentMethod && (
          <Text style={[s.mode, {color: theme.primary}]}>
            Pago solicitado · {order.requestedPaymentMethod === 'transfer' ? 'Transferencia' : 'Al recibir'}
          </Text>
        )}
        {details ? renderDetails() : children}
        {compact && footer}
      </ScrollView>
      {!compact && footer}
    </View>
  );
}

const s = StyleSheet.create({
  card: {backgroundColor: '#1B1B1B', borderRadius: 18, borderWidth: 1, paddingHorizontal: 12, overflow: 'hidden'},
  heading: {paddingVertical: 10, gap: 5, borderBottomWidth: 1, borderColor: '#383838'},
  row: {flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between', gap: 5},
  code: {fontSize: 18, fontWeight: '900'},
  time: {fontSize: 13, color: '#CCC', fontWeight: '700'},
  status: {fontSize: 12, color: '#FFF', fontWeight: '900'},
  mode: {fontSize: 12, color: '#CCC', fontWeight: '700'},
  customer: {fontSize: 14, fontWeight: '700', color: '#EEE', flexShrink: 1},
  total: {fontSize: 13, fontWeight: '800', color: '#DDD'},
  content: {paddingVertical: 8, gap: 8},
  footer: {flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 8, borderTopWidth: 1, borderColor: '#383838'},
  toggle: {minHeight: 44, justifyContent: 'center', paddingHorizontal: 10, borderWidth: 1, borderRadius: 12},
  label: {fontWeight: '800', fontSize: 13},
});
