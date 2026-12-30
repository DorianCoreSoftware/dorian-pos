import React, {useEffect, useState} from 'react';
import { Text, TextInput } from '../../../context/AppZoom';
import {ActivityIndicator, Pressable, StyleSheet, View} from 'react-native';
import {useBusiness} from '../../../context/BusinessContext';
import {supabase} from '../../../services/supabase';
import {areaLines} from '../../../services/manualAreas';
import type {DeliveryZone} from '../../../services/adminDeliveryService';

interface Entry {
  postal_code: string;
  settlement: string;
  delivery_name: string;
  locality_type: string;
}

interface Props {
  zones: DeliveryZone[];
  selectedId?: string;
  manualAreas: string;
  disabled: boolean;
  onAdd: (lines: string[]) => void;
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function DeliveryAreaCatalog({zones, selectedId, manualAreas, disabled, onAdd}: Props) {
  const {theme} = useBusiness();
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Entry[]>();
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(8);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || rows) return;
    let current = true;
    setFailed(false);
    async function load() {
      try {
        const {data, error} = await supabase.from('delivery_area_catalog')
          .select('postal_code,settlement,delivery_name,locality_type')
          .order('postal_code').order('delivery_name');
        if (error || !data) throw error;
        if (current) setRows(data);
      } catch {
        if (current) setFailed(true);
      }
    }
    void load();
    return () => {current = false;};
  }, [open, rows]);

  const assigned = new Map<string,string>();
  for (const zone of zones) {
    if (zone.id === selectedId) continue;
    for (const line of areaLines(zone.manualAreas)) assigned.set(line.toLowerCase(), zone.name);
  }
  for (const line of areaLines(manualAreas)) assigned.set(line.toLowerCase(), 'En esta zona');

  const query = normalize(search);
  const entries = (rows ?? []).filter(row =>
    normalize([row.postal_code, row.delivery_name, row.settlement].join(' ')).includes(query)
  ).map(row => {
    const line = row.postal_code + ' ' + row.delivery_name;
    const owner = assigned.get(line.toLowerCase()) ??
      assigned.get((row.postal_code + ' ' + row.settlement).toLowerCase());
    return {line, owner, type: row.locality_type};
  });
  const free = entries.filter(item => !item.owner).map(item => item.line);
  const action = {color: theme.primary, fontWeight: '700' as const, paddingVertical: 12};
  const muted = {color: theme.textMuted, fontSize: 13};
  return (
    <View style={{marginBottom: 8}}>
      <Pressable accessibilityRole="button" accessibilityState={{expanded: open}}
        onPress={() => setOpen(!open)}>
        <Text style={action}>{open ? 'Cerrar catálogo' : 'Agregar desde el catálogo'}</Text>
      </Pressable>
      {open && (
        <View style={[styles.panel, {borderColor: theme.border, backgroundColor: theme.surface}]}>
          {failed ? <Text style={muted}>Catálogo no disponible. Cierra y vuelve a abrir para reintentar.</Text>
            : !rows ? <ActivityIndicator color={theme.primary} /> : (
              <>
                <TextInput style={[styles.input, {color: theme.text, borderColor: theme.border}]}
                  placeholder="Código postal o asentamiento" placeholderTextColor={theme.textMuted}
                  value={search} onChangeText={value => {setSearch(value); setLimit(8);}} />
                <Text style={muted}>{entries.length} resultados · {free.length} sin asignar</Text>
                {/^\d{5}$/.test(query) && free.length > 1 && (
                  <Pressable accessibilityRole="button" disabled={disabled} onPress={() => onAdd(free)}>
                    <Text style={action}>Agregar los {free.length} disponibles del CP {query}</Text>
                  </Pressable>
                )}
                {entries.slice(0, limit).map(item => (
                  <Pressable key={item.line} accessibilityRole="button" disabled={disabled || !!item.owner}
                    onPress={() => onAdd([item.line])}
                    style={[styles.row, {borderColor: theme.border}]}>
                    <Text style={{color: theme.text}}>{item.line}</Text>
                    <Text style={muted}>{item.type} · <Text style={item.owner ? muted : action}>
                      {item.owner || '+ Agregar'}
                    </Text></Text>
                  </Pressable>
                ))}
                {entries.length > limit && <Text accessibilityRole="button" style={action}
                  onPress={() => setLimit(limit + 12)}>Mostrar más</Text>}
                <Text style={muted}>Revisa la cobertura y guarda la zona para aplicar los cambios.</Text>
              </>
            )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {borderRadius: 12, borderWidth: 1, padding: 12, gap: 8},
  input: {borderRadius: 8, borderWidth: 1, padding: 12},
  row: {borderTopWidth: 1, paddingVertical: 9, gap: 4},
});
