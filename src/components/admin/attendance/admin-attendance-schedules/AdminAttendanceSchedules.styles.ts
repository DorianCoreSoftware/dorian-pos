import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  loading: { minHeight: 100, alignItems: 'center', justifyContent: 'center', gap: 8 },
  container: {
    width: '100%',
  },
  card: {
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
  subtitle: {
    marginTop: 4,
    marginBottom: 14,
    fontSize: 11,
    lineHeight: 16,
  },
  employeeRow: {
    marginBottom: 14,
  },
  employeeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  employeeButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  employeeButtonPhone: { minWidth: 160, maxWidth: 210, flexGrow: 0, flexBasis: 'auto' },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  modeRowPhone: { alignItems: 'flex-start' },
  dayRow: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
  },

  dayRowPhone: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 10,
    paddingVertical: 12,
  },

  dayNameWrap: {
    width: 120,
  },

  dayTopRowPhone: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },

  dayNameWrapPhone: {
    flex: 1,
    minWidth: 0,
  },

  timeRowPhone: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },

  timeFieldPhone: {
    flex: 1,
    minWidth: 0,
  },

  timeLabel: {
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 5,
  },

  timeSeparatorPhone: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 1,
  },

  timeInput: {
    minHeight: 42,
    minWidth: 82,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 10,
    textAlign: 'center',
    fontWeight: '800',
  },
  saveButton: {
    minHeight: 48,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  incidentHeader: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  refreshButton: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  incidentFooter: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 },
  showMoreButton: {
    minHeight: 40,
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  incidentRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
  },
  incidentRowCompact: { minWidth: 0, width: '100%', minHeight: 0, flexWrap: 'wrap', alignItems: 'flex-start', gap: 8, paddingVertical: 12 },
  incidentEmployee: { flex: 1, minWidth: 180 },
  incidentEmployeeCompact: { width: '100%', minWidth: 0 },
  incidentTime: { width: 190 },
  incidentTimeCompact: { flexGrow: 1, flexBasis: 145, minWidth: 0 },
  incidentStatus: { width: 240 },
  incidentStatusCompact: { width: '100%', minWidth: 0, paddingTop: 2 },
  timeSelector: {
    minHeight: 42,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

});
