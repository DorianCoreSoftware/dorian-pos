import {
  StyleSheet,
} from 'react-native';

export const styles =
  StyleSheet.create({
    container: {
      flex: 1,
    },

    content: {
      paddingBottom: 40,
    },

    contentPhone: {
      paddingBottom: 28,
    },

    loadingContainer: {
      flex: 1,
      minHeight: 280,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },

    loadingText: {
      marginTop: 12,
      fontSize: 13,
    },

    header: {
    marginBottom: 18,
    },

    title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
    },

    subtitle: {
      fontSize: 12,
      lineHeight: 18,
      marginTop: 5,
      maxWidth: 760,
    },

    card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    },

    cardTitle: {
      fontSize: 17,
      fontWeight: '900',
    },

    cardSubtitle: {
      fontSize: 11,
      lineHeight: 16,
      marginTop: 4,
      marginBottom: 16,
    },

    field: {
      marginBottom: 14,
    },

    label: {
      fontSize: 10,
      fontWeight: '800',
      marginBottom: 6,
    },

    input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    fontSize: 14,
    },

    twoColumnRow: {
      flexDirection: 'row',
      gap: 12,
    },

    twoColumnRowPhone: {
      flexDirection: 'column',
      gap: 0,
    },

    flexField: {
      flex: 1,
      minWidth: 0,
    },

    colorPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
    },

    colorPreview: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    },

    previewText: {
      flex: 1,
      fontSize: 10,
      lineHeight: 15,
    },

    featureRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    },

    featureRowLast: {
      borderBottomWidth: 0,
      paddingBottom: 0,
    },

    featureText: {
      flex: 1,
      minWidth: 0,
    },

    featureTitle: {
      fontSize: 13,
      fontWeight: '900',
    },

    featureDescription: {
      fontSize: 10,
      lineHeight: 15,
      marginTop: 3,
    },

    saveButton: {
    minHeight: 48,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    },

    saveButtonDisabled: {
      opacity: 0.55,
    },

    saveButtonText: {
      fontSize: 13,
      fontWeight: '900',
    },
  });
