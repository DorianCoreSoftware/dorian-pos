import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  loading: {
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  headerText: {
    flex: 1,
    minWidth: 240,
  },
  title: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
  },
  settingsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  field: {
    flexGrow: 1,
    flexBasis: 180,
    minWidth: 150,
    padding: 11,
    borderWidth: 1,
    borderRadius: 13,
  },
  label: {
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 5,
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  primaryButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metric: {
    flexGrow: 1,
    flexBasis: 140,
    minWidth: 120,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: '900',
  },
  metricLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
  },
  sectionTitle: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '900',
  },
  table: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },
  headerRow: {
    minHeight: 38,
  },
  dayCell: {
    width: 190,
    paddingHorizontal: 8,
  },
  smallCell: {
    width: 125,
    paddingHorizontal: 8,
    fontSize: 12,
  },
  moneyCell: {
    width: 145,
    paddingHorizontal: 8,
    fontSize: 12,
  },
  empty: {
    fontSize: 12,
    paddingVertical: 8,
  },
  alertRow: {
    marginTop: 9,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  alertText: {
    flex: 1,
    minWidth: 230,
  },
  alertNumbers: {
    minWidth: 230,
  },
  peakGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  peakCard: {
    flexGrow: 1,
    flexBasis: 150,
    minWidth: 130,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
  },
  note: {
    fontSize: 11,
    lineHeight: 17,
  },
});
