import React, { useEffect, useMemo, useRef, useState } from 'react';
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
      <a href={link?.href} aria-label={link ? banner.title || 'Abrir anuncio' : undefined}
        target={link && link.origin !== window.location.origin ? '_blank' : undefined}
        rel="noopener noreferrer" style={{display: 'block', textDecoration: 'none'}}>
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
      </a>
      {failed && <SupportNotice topic="un anuncio del menú" />}
    </View>
  );
}

function CampaignCarousel({ banners }: { banners: WebBanner[] }) {
  const { theme } = useBusiness();
  const count = banners.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const start = useRef<{x: number; y: number} | null>(null);
  const current = index % count;
  const banner = banners[current];

  useEffect(() => {
    if (count < 2 || paused || hovered || touching) return;
    const timer = setTimeout(() => setIndex((current + 1) % count), 6000);
    return () => clearTimeout(timer);
  }, [count, current, paused, hovered, touching]);

  function move(step: number) {
    setIndex((current + count + step) % count);
  }

  return (
    <section aria-label="Anuncios" aria-roledescription="carrusel"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? {x: touch.clientX, y: touch.clientY} : null;
        setTouching(true);
      }}
      onTouchCancel={() => setTouching(false)}
      onTouchEnd={event => {
        setTouching(false);
        if (!start.current || count < 2) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}>
      <div onFocus={() => setPaused(true)}>
        <Campaign key={banner.id} banner={banner} />
      </div>
      {count > 1 && (
        <View style={[styles.controls, {backgroundColor: theme.surfaceAlt}]}>
          <Pressable accessibilityRole="button" accessibilityLabel="Anuncio anterior" onPress={() => move(-1)} style={styles.control}>
            <Text style={{color: theme.text, fontSize: 24}}>‹</Text>
          </Pressable>
          <Text style={{color: theme.text, fontWeight: '700'}}>{current + 1} / {count}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={paused ? 'Reanudar anuncios' : 'Pausar anuncios'}
            onPress={() => setPaused(!paused)} style={styles.control}>
            <Text style={{color: theme.primary, fontWeight: '900'}}>{paused ? '▶' : 'Ⅱ'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Anuncio siguiente" onPress={() => move(1)} style={styles.control}>
            <Text style={{color: theme.text, fontSize: 24}}>›</Text>
          </Pressable>
        </View>
      )}
    </section>
  );
}

function randomProductId(items: Product[]) {
  return items[Math.floor(Math.random() * items.length)]?.id;
}

export default function MenuDiscovery({ products, banners, firstName, onSelect, onEventsPress }: Props) {
  const { business, theme } = useBusiness();
  const { formatCurrency } = useCurrency();
  const { width } = useWindowDimensions();
  const [failedImage, setFailedImage] = useState<string>();
  const pool = useMemo(() => products.filter(p => p.is_available !== false && p.is_active !== false && Number(p.price) > 0), [products]);
  const [choice, setChoice] = useState<string | undefined>(() => randomProductId(pool));
  const featured = pool.find(item => item.id === choice);
  useEffect(() => {
    if (!featured && pool.length) setChoice(randomProductId(pool));
  }, [featured, pool]);
  const showPhoto = featured?.image_url && featured.image_url !== failedImage;
  const events = business?.features.eventsEnabled && onEventsPress;
  const wide = width >= 840;
  const hasAside = banners.length > 0 || !!events;
  if (!featured && !hasAside) return null;

  function surprise() {
    const others = pool.filter(item => item.id !== choice);
    setChoice(randomProductId(others));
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
          {!!banners.length && <CampaignCarousel banners={banners} />}
            {!!events && <Pressable accessibilityRole="button" onPress={onEventsPress}
              style={[styles.action, {flexGrow: 1, backgroundColor: withAlpha(theme.primary, 0.12)}]}>
              <Text style={{color: theme.primary, fontWeight: '800'}}>Cotizar evento ›</Text>
            </Pressable>}
        </View>}
      </View>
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
  controls: { marginTop: 8, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  control: { minWidth: 48, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  campaign: { borderWidth: 1, borderRadius: 20, overflow: 'hidden' },
  caption: { padding: 14, gap: 10, flexDirection: 'row', alignItems: 'center' },
});
