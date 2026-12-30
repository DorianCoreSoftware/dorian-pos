import React, {useState} from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {useAppZoom, zoomLevels} from '../../context/AppZoom';
import {useBusiness} from '../../context/BusinessContext';

export function ZoomControl() {
  const {theme} = useBusiness();
  const {scale, setScale} = useAppZoom();
  const [open, setOpen] = useState(false);
  const index = zoomLevels.indexOf(scale);
  const percent = Math.round(scale * 100) + '%';
  const button = {backgroundColor: theme.surfaceAlt, borderColor: theme.border};
  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={'Tamaño del texto, ' + percent}
        style={[styles.trigger, button]} onPress={() => setOpen(true)}>
        <Text style={{color: theme.primary, fontWeight: '900', fontSize: 16}}>Aa</Text>
        <Text style={{color: theme.text, fontSize: 11}}>{percent}</Text>
      </Pressable>
      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <Pressable accessibilityLabel="Cerrar" style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
          <View style={[styles.panel, {backgroundColor: theme.surface, borderColor: theme.border}]}>
            <Text style={{color: theme.text, fontSize: 18, fontWeight: '800'}}>Tamaño del texto</Text>
            <Text style={{color: theme.textMuted, fontSize: Math.round(14 * scale)}}>Toda la app en este dispositivo</Text>
            <View style={styles.row}>
              {[-1, 0, 1].map(step => {
                const next = zoomLevels[index + step];
                return step === 0 ? (
                  <Text key={step} style={{color: theme.text, fontSize: 20, fontWeight: '800'}}>{percent}</Text>
                ) : (
                  <Pressable key={step} disabled={!next} accessibilityRole="button"
                    accessibilityLabel={step < 0 ? 'Reducir texto' : 'Aumentar texto'}
                    onPress={() => setScale(next)} style={[styles.step, button, {opacity: next ? 1 : 0.35}]}>
                    <Text style={{color: theme.primary, fontSize: 20, fontWeight: '900'}}>{step < 0 ? 'A−' : 'A+'}</Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.row}>
              <Pressable accessibilityRole="button" onPress={() => setScale(1)} style={styles.action}>
                <Text style={{color: theme.text}}>Restablecer</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => setOpen(false)}
                style={[styles.action, {backgroundColor: theme.primary}]}>
                <Text style={{color: theme.onPrimary, fontWeight: '900'}}>Listo</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {minWidth: 46, minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 12, borderWidth: 1},
  overlay: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0009', padding: 14},
  panel: {width: '100%', maxWidth: 340, borderWidth: 1, borderRadius: 20, padding: 18, gap: 14},
  row: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  step: {borderWidth: 1, borderRadius: 12, minWidth: 62, padding: 12, alignItems: 'center'},
  action: {paddingHorizontal: 16, paddingVertical: 14, borderRadius: 12},
});
