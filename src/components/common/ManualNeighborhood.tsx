import { SupportNotice } from '../SupportNotice';
import React, {useEffect, useState} from 'react';
import { Text } from '../../context/AppZoom';
import {ActivityIndicator, Pressable, StyleSheet, View} from 'react-native';
import {useBusiness} from '../../context/BusinessContext';
import {supabase} from '../../services/supabase';
import {neighborhoodsFor} from '../../services/manualAreas';

interface Props {
  postalCode: string;
  value: string;
  onSelect: (name: string) => void;
}

export function ManualNeighborhood({postalCode, value, onSelect}: Props) {
  const {theme} = useBusiness();
  const [zones, setZones] = useState<string[]>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [open, setOpen] = useState(false);
  const ready = /^\d{5}$/.test(postalCode);

  useEffect(() => {
    if (!ready || zones) return;
    let active = true;
    setFailed(false);
    async function load() {
      try {
        const {data, error} = await supabase.from('delivery_zones')
          .select('manual_areas').eq('is_active', true);
        if (error || !data) throw error;
        if (active) setZones(data.map(row => row.manual_areas));
      } catch {
        if (active) setFailed(true);
      }
    }
    void load();
    return () => {active = false;};
  }, [ready, retry, zones]);

  const names = ready && zones ? neighborhoodsFor(zones, postalCode) : [];
  const status = !ready ? 'Primero ingresa los 5 dígitos del código postal.'
    : failed ? 'No se pudieron cargar las colonias.'
    : !zones ? 'Buscando colonias…'
    : !names.length ? 'Sin cobertura para este código postal.' : '';
  const field = {backgroundColor: theme.surface, borderColor: theme.border};
  return (
    <View style={styles.group}>
      <Text style={[styles.label, {color: theme.text}]}>Colonia</Text>
      {status ? (
        <View accessibilityLiveRegion="polite" style={[styles.box, field,
          ready && (failed || zones) ? styles.error : null]}>
          {ready && !failed && !zones && <ActivityIndicator color={theme.primary} />}
          <Text style={[styles.copy, {color: ready ? theme.text : theme.textMuted}]}>{status}</Text>
          {ready && (failed || zones) && (
            <Text accessibilityRole="button" style={{color: theme.primary, fontWeight: '700'}}
              onPress={() => {setZones(undefined); setRetry(n => n + 1);}}>Reintentar</Text>
          )}
        </View>
      ) : (
        <View style={[styles.list, field]}>
          <Pressable accessibilityRole="button" accessibilityState={{expanded: open}}
            style={styles.row} onPress={() => setOpen(!open)}>
            <Text style={{color: value ? theme.text : theme.textMuted}}>{value || 'Selecciona tu colonia'}</Text>
            <Text style={{color: theme.primary}}>{open ? '▲' : '▼'}</Text>
          </Pressable>
          {open && names.map(name => (
            <Pressable key={name} accessibilityRole="button"
              style={[styles.row, {borderTopWidth: 1, borderColor: theme.border}]}
              onPress={() => {onSelect(name); setOpen(false);}}>
              <Text style={{color: name === value ? theme.primary : theme.text}}>{name}</Text>
            </Pressable>
          ))}
        </View>
      )}
      {ready && !!status && (failed || !!zones) && <SupportNotice topic="la cobertura de mi colonia" />}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {marginBottom: 14, gap: 6},
  label: {fontSize: 13, fontWeight: '700'},
  list: {borderRadius: 10, borderWidth: 1},
  row: {minHeight: 46, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  box: {borderRadius: 10, borderWidth: 1, padding: 12, flexDirection: 'row', gap: 8, alignItems: 'center'},
  error: {backgroundColor: '#2A1717', borderColor: '#7D3030'},
  copy: {fontSize: 13, lineHeight: 19, flex: 1},
});
