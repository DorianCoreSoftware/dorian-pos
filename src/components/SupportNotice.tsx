import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { useBusiness } from '../context/BusinessContext';
import { buildWhatsAppSupportUrl } from '../web/utils/whatsappSupport';

export function SupportNotice({ topic, compact = false }: { topic: string; compact?: boolean }) {
  const { business, theme } = useBusiness();
  if (Platform.OS !== 'web') return null;
  const url = buildWhatsAppSupportUrl(
    business?.socialLinks?.whatsapp,
    `Hola, necesito ayuda con ${topic}. ¿Me pueden atender?`,
  );
  const phone = url?.match(/wa\.me\/(\d+)/)?.[1];
  if (!phone || !url) {
    return compact ? null : (
      <Text accessibilityRole="alert" style={{ color: theme.text, marginVertical: 10 }}>
        Intenta de nuevo o contacta directamente al negocio. WhatsApp no está disponible.
      </Text>
    );
  }
  return (
    <View style={{
      maxWidth: 460, alignSelf: 'stretch', gap: 8, marginVertical: 6,
      padding: compact ? 0 : 12, borderRadius: 16, backgroundColor: theme.surfaceAlt,
    }}>
      {!compact && (
        <Text selectable accessibilityRole="alert" style={{ color: theme.text, fontSize: 14, lineHeight: 20 }}>
          Para resolverlo, escríbenos por WhatsApp al +{phone}.
        </Text>
      )}
      <Pressable accessibilityRole="link" onPress={() => window.open(url, '_blank', 'noopener,noreferrer')}
        style={({ pressed }) => ({
          minHeight: 44, paddingHorizontal: 12, justifyContent: 'center', alignItems: 'center',
          borderRadius: 12, backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1,
        })}>
        <Text style={{ color: theme.onPrimary, fontWeight: '800', textAlign: 'center' }}>
          {compact ? 'Hablar con alguien por WhatsApp' : 'Escribir por WhatsApp'}
        </Text>
      </Pressable>
    </View>
  );
}

export class WebErrorBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View style={{ padding: 20, flex: 1, justifyContent: 'center', alignSelf: 'center', maxWidth: '100%' }}>
        <Text style={{ color: 'white', fontSize: 20, fontWeight: '800' }}>No pudimos mostrar esta sección.</Text>
        <SupportNotice topic="la página del negocio" />
        <Pressable accessibilityRole="button" onPress={() => this.setState({ failed: false })}>
          <Text style={{ color: 'white', padding: 14, textAlign: 'center' }}>Volver a intentar</Text>
        </Pressable>
      </View>
    );
  }
}
