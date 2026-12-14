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
    minWidth: 250,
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
  table: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  tableRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },
  tableHeader: {
    minHeight: 38,
  },
  employeeCell: {
    width: 210,
    paddingHorizontal: 8,
  },
  dateCell: {
    width: 110,
    paddingHorizontal: 8,
    fontSize: 12,
  },
  timeCell: {
    width: 180,
    paddingHorizontal: 8,
  },
  statusCell: {
    width: 210,
    paddingHorizontal: 8,
  },
  deltaCell: {
    width: 150,
    paddingHorizontal: 8,
  },
  actionCell: {
    width: 260,
    paddingHorizontal: 8,
  },
  noteInput: {
    minHeight: 72,
    borderWidth: 1,
    borderRadius: 13,
    padding: 11,
    textAlignVertical: 'top',
  },
  reviewButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
});
