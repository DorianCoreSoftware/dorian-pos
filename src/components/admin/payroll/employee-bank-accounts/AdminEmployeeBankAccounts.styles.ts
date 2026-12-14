import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  subtitle: { fontSize: 12, lineHeight: 18 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 12,
  },
  card: {
    flexGrow: 1,
    flexBasis: 260,
    minWidth: 220,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
  },
  employeeName: { fontSize: 15, fontWeight: '900' },
  role: { fontSize: 10, fontWeight: '800' },
  field: { gap: 5 },
  label: { fontSize: 10, fontWeight: '900', letterSpacing: 0.4 },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
  },
  saveButton: {
    minHeight: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
});
