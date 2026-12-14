import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  help: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 17,
  },
  dateRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  field: {
    minWidth: 150,
    flexGrow: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 4,
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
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
  loading: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  statusBox: {
    marginTop: 12,
    padding: 13,
    borderWidth: 1,
    borderRadius: 14,
  },
  checkRow: {
    minHeight: 48,
    borderTopWidth: 1,
    paddingTop: 7,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  lockBox: {
    marginTop: 12,
    padding: 13,
    borderWidth: 1,
    borderRadius: 14,
  },
  historyHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'flex-start',
  },
  snapshotRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  footer: {
    fontSize: 10,
    lineHeight: 16,
  },
});
