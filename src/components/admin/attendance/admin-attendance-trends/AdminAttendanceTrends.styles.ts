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
    minWidth: 260,
  },
  title: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
  },
  help: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 17,
  },
  button: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: 9,
    padding: 9,
    borderWidth: 1,
    borderRadius: 15,
    marginBottom: 14,
  },
  pill: {
    minHeight: 36,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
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
    fontSize: 22,
    fontWeight: '900',
  },
  contextBox: {
    marginTop: 12,
    padding: 13,
    borderWidth: 1,
    borderRadius: 14,
  },
  contextText: {
    marginTop: 5,
    fontSize: 11,
    lineHeight: 17,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  employeeTable: {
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
  employeeCell: {
    width: 220,
    paddingHorizontal: 8,
  },
  trendCell: {
    width: 165,
    paddingHorizontal: 8,
  },
  metricCell: {
    width: 135,
    paddingHorizontal: 8,
  },
  sampleCell: {
    width: 120,
    paddingHorizontal: 8,
  },
  patternHeader: {
    flexDirection: 'row',
    gap: 10,
  },
  patternSummary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  smallSummary: {
    flexGrow: 1,
    flexBasis: 220,
    minWidth: 190,
    borderWidth: 1,
    borderRadius: 10,
    padding: 11,
  },
  weekdayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 10,
  },
  dayCard: {
    flexGrow: 1,
    flexBasis: 130,
    minWidth: 115,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
  },
  footer: {
    fontSize: 10,
    lineHeight: 16,
  },
});
