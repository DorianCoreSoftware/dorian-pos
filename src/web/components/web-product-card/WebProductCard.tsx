import React, { useState } from 'react';
import { DimensionValue, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useBusiness } from '../../../context/BusinessContext';
import { useCurrency } from '../../../hooks/useCurrency';
import { Product } from '../../../types';
import { SupportNotice } from '../../../components/SupportNotice';

interface WebProductCardProps {
  product: Product;
  width: DimensionValue;
  onPress: (product: Product) => void;
}

export default function WebProductCard({ product, width, onPress }: WebProductCardProps) {
  const { business, theme } = useBusiness();
  const { formatCurrency } = useCurrency();
  const { width: viewport } = useWindowDimensions();
  const compact = viewport < 520;
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const failed = !!product.image_url && failedUrl === product.image_url;
  const price = formatCurrency(Number(product.price));
  return (
    <View style={{ width }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Ver ${product.name}, ${price}`}
        onPress={() => onPress(product)}
        style={({ pressed }) => [
          styles.card, compact && styles.horizontal,
          { backgroundColor: theme.surface, borderColor: pressed ? theme.primary : theme.border, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <View style={[compact ? styles.thumb : styles.photo, { backgroundColor: theme.surfaceAlt }]}>
          {product.image_url && !failed ? (
            <Image source={{ uri: product.image_url }} resizeMode="cover" style={StyleSheet.absoluteFill}
              onError={() => setFailedUrl(product.image_url)} />
          ) : (
            <Text style={{ fontSize: 24, fontWeight: '900', color: theme.primary }}>
              {(business?.identity.shortName || product.name).slice(0, 2).toUpperCase()}
            </Text>
          )}
        </View>
        <View style={[styles.body, compact && { padding: 12 }]}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>{product.name}</Text>
          {!!product.description && (
            <Text style={[styles.description, { color: theme.textMuted }]} numberOfLines={compact ? 2 : 3}>
              {product.description}
            </Text>
          )}
          <View style={styles.footer}>
            <Text style={[styles.price, { color: theme.text }]}>{price}</Text>
            <View style={[styles.action, { backgroundColor: theme.primary }]}>
              <Text style={{ color: theme.onPrimary, fontSize: 13, fontWeight: '800' }}>Ver opciones ›</Text>
            </View>
          </View>
        </View>
      </Pressable>
      {failed && <>
        <Text style={{ color: theme.textMuted, marginTop: 8 }}>No se pudo mostrar la foto.</Text>
        <SupportNotice topic="la foto de un producto" />
      </>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 22, borderWidth: 1, overflow: 'hidden' },
  horizontal: { flexDirection: 'row', padding: 6, alignItems: 'center' },
  thumb: { width: '31%', aspectRatio: 0.85, borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  photo: { width: '100%', aspectRatio: 1.48, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, minWidth: 0, padding: 16, gap: 6 },
  name: { fontSize: 18, lineHeight: 23, fontWeight: '800', letterSpacing: -0.35 },
  description: { fontSize: 14, lineHeight: 20 },
  footer: { marginTop: 'auto', paddingTop: 8, gap: 8, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 17, fontWeight: '800' },
  action: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 10 },
});
