import React, { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useBusiness } from '../../../context/BusinessContext';
import { useCurrency } from '../../../hooks/useCurrency';
import { withAlpha } from '../../../theme/brandStyles';
import type { Product } from '../../../types';
import type { WebBanner } from '../../../services/webBannerService';
import { SupportNotice } from '../../../components/SupportNotice';

interface Props {
  products: Product[];
  banners: WebBanner[];
  firstName?: string;
  onSelect: (product: Product) => void;
  onEventsPress?: () => void;
}

function destination(value: string | null) {
  if (!value?.trim() || value.trim() === '/' || typeof window === 'undefined') return null;
  try {
    const url = new URL(value, window.location.origin);
    return ['http:', 'https:'].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

function Campaign({ banner }: { banner: WebBanner }) {
  const { theme } = useBusiness();
  const [failed, setFailed] = useState(false);
  const link = destination(banner.targetUrl);
  return (
    <View style={[styles.campaign, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Pressable disabled={!link} accessibilityRole={link ? 'link' : undefined}
        accessibilityLabel={banner.title || 'Abrir anuncio'}
        onPress={() => {
          if (!link) return;
          if (link.origin === window.location.origin) window.location.assign(link.href);
          else window.open(link.href, '_blank', 'noopener,noreferrer');
        }}>
        {!failed && <Image source={{uri: banner.imageUrl}} resizeMode="contain"
          onError={() => setFailed(true)} style={{width: '100%', aspectRatio: 16 / 7}} />}
        {(banner.title || banner.description || link) && (
          <View style={styles.caption}>
            <View style={{flex: 1, gap: 4}}>
              {!!banner.title && <Text style={{color: theme.text, fontSize: 16, fontWeight: '900'}}>{banner.title}</Text>}
              {!!banner.description && <Text style={{color: theme.textMuted, lineHeight: 19}}>{banner.description}</Text>}
            </View>
            {!!link && <Text style={{color: theme.primary, fontWeight: '800'}}>Ver más ›</Text>}
          </View>
        )}
      </Pressable>
      {failed && <SupportNotice topic="un anuncio del menú" />}
    </View>
  );
}

export default function MenuDiscovery({ products, banners, firstName, onSelect, onEventsPress }: Props) {
  const { business, theme } = useBusiness();
  const { formatCurrency } = useCurrency();
  const { width } = useWindowDimensions();
  const [choice, setChoice] = useState<string>();
  const [failedImage, setFailedImage] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const pool = useMemo(() => products.filter(p => p.is_available !== false && p.is_active !== false && Number(p.price) > 0), [products]);
  const featured = pool.find(item => item.id === choice) ?? pool.find(item => item.image_url) ?? pool[0];
  const showPhoto = featured?.image_url && featured.image_url !== failedImage;
  const events = business?.features.eventsEnabled && onEventsPress;
  const wide = width >= 840;
  const hasAside = banners.length > 0 || !!events;
  if (!featured && !hasAside) return null;

  function surprise() {
    const others = pool.filter(item => item.id !== featured.id);
    setChoice(others[Math.floor(Math.random() * others.length)]?.id);
  }

  return (
    <View style={{marginBottom: 14, gap: 12}}>
      <View style={{flexDirection: wide ? 'row' : 'column', gap: 14}}>
        {featured && (
          <View style={[styles.feature, wide && {flex: 1.6}, {backgroundColor: theme.surface, minHeight: wide ? 320 : 272}]}>
            {showPhoto ? (
              <Image source={{uri: featured.image_url!}} style={StyleSheet.absoluteFill} resizeMode="cover"
                onError={() => setFailedImage(featured.image_url!)} />
            ) : (
              <View style={[styles.orbit, {borderColor: withAlpha(theme.primary, 0.19)}]}>
                <View style={[styles.inner, {backgroundColor: theme.primary}]} />
              </View>
            )}
            <View pointerEvents="none" style={[StyleSheet.absoluteFill, {
              position: "absolute", ...{backgroundImage: 'linear-gradient(110deg, rgba(10,10,12,0.95), rgba(10,10,12,0.50) 63%, rgba(10,10,12,0.04)), linear-gradient(0deg,rgba(0,0,0,0.62),transparent 65%)'},
            }]} />
            <View style={{ padding: wide ? 28 : 18, gap: 12, flexGrow: 1, justifyContent: 'space-between' }}>
              <Text style={styles.kicker}>{firstName ? 'Hola, ' + firstName + '. ¿Qué se te antoja?' : '¿Qué se te antoja hoy?'}</Text>
              <View accessibilityLiveRegion="polite" style={{gap: 8, maxWidth: 530}}>
                <Text numberOfLines={3} style={[styles.heading, {fontSize: wide ? 42 : 30, lineHeight: wide ? 46 : 34}]}>{featured.name}</Text>
                {!!featured.description && <Text numberOfLines={2} style={styles.copy}>{featured.description}</Text>}
              </View>
              <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 8}}>
                <Pressable accessibilityRole="button" onPress={() => onSelect(featured)}
                  style={[styles.action, {backgroundColor: theme.primary}]}>
                  <Text style={{color: theme.onPrimary, fontWeight: '900'}}>Ver opciones · {formatCurrency(featured.price)}</Text>
                </Pressable>
                {pool.length > 1 && <Pressable accessibilityRole="button" onPress={surprise}
                  style={[styles.action, {backgroundColor: '#161616CC', borderColor: '#FFFFFF70', borderWidth: 1}]}>
                  <Text style={{color: '#FFF', fontWeight: '800'}}>Sorpréndeme</Text>
                </Pressable>}
              </View>
            </View>
          </View>
        )}
        {hasAside && <View style={[{gap: 10, minWidth: 0}, wide && {flex: 1, justifyContent: 'center'}]}>
          {!!banners.length && <Campaign key={banners[0].imageUrl} banner={banners[0]} />}
          <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 8}}>
            {banners.length > 1 && <Pressable accessibilityRole="button" accessibilityState={{expanded}}
              onPress={() => setExpanded(!expanded)} style={[styles.action, {flexGrow: 1, backgroundColor: theme.surfaceAlt}]}>
              <Text style={{color: theme.text, fontWeight: '700'}}>{expanded ? 'Ver menos' : 'Más novedades · ' + (banners.length - 1)}</Text>
            </Pressable>}
            {!!events && <Pressable accessibilityRole="button" onPress={onEventsPress}
              style={[styles.action, {flexGrow: 1, backgroundColor: withAlpha(theme.primary, 0.12)}]}>
              <Text style={{color: theme.primary, fontWeight: '800'}}>Cotizar evento ›</Text>
            </Pressable>}
          </View>
        </View>}
      </View>
      {expanded && <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 12}}>
        {banners.slice(1).map(item => <View key={item.id} style={{width: wide ? '48%' : '100%'}}><Campaign banner={item} /></View>)}
      </View>}
      {featured?.image_url && failedImage === featured.image_url && <SupportNotice topic="la imagen de un producto" />}
    </View>
  );
}

const styles = StyleSheet.create({
  feature: { overflow: 'hidden', borderRadius: 26, minWidth: 0 },
  orbit: { position: 'absolute', width: 460, height: 460, borderRadius: 230, right: -118, top: -112,
    borderWidth: 60, justifyContent: 'center', alignItems: 'center' },
  inner: { width: 250, height: 250, borderRadius: 125 },
  kicker: { fontSize: 15, fontWeight: '700', color: '#FFF' },
  heading: { color: '#FFF', fontWeight: '900', letterSpacing: -1 },
  copy: { color: '#EFEFEF', fontSize: 15, lineHeight: 21 },
  action: { minHeight: 46, justifyContent: 'center', alignItems: 'center', borderRadius: 16, paddingHorizontal: 14 },
  campaign: { borderWidth: 1, borderRadius: 20, overflow: 'hidden' },
  caption: { padding: 14, gap: 10, flexDirection: 'row', alignItems: 'center' },
});
