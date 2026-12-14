import {
  StyleSheet,
} from 'react-native';

export const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      minHeight: 0,
    },

    mainScroll: {
      flex: 1,
      minHeight: 0,
    },

    mainContent: {
      flexGrow: 1,
      paddingBottom: 20,
    },

    mainContentPhone: {
      paddingBottom: 36,
    },
    header: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 18,
    },

    headerPhone: {
      gap: 9,
      marginBottom: 10,
    },
    title: {
      fontSize: 26,
      lineHeight: 31,
      fontWeight: '900',
    },
    subtitle: {
      marginTop: 4,
      fontSize: 11,
      lineHeight: 17,
      maxWidth: 680,
    },
    toolbar: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 9,
      marginBottom: 14,
      padding: 9,
      borderWidth: 1,
      borderRadius: 15,
    },

    toolbarPhone: {
      flexWrap: 'nowrap',
      gap: 7,
      paddingRight: 10,
      marginBottom: 10,
    },

    toolbarScrollPhone: {
      flexGrow: 0,
      flexShrink: 0,
    },
    button: {
      minHeight: 42,
      paddingHorizontal: 13,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },

    buttonPhone: {
      minHeight: 36,
      paddingHorizontal: 12,
    },
    buttonText: {
      fontSize: 9,
      fontWeight: '900',
    },
    filter: {
      minHeight: 36,
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    list: {
      gap: 12,
      paddingBottom: 28,
    },
    card: {
      borderWidth: 1,
      borderRadius: 16,
      padding: 15,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },
    cardInfo: {
      flex: 1,
    },
    campaignName: {
      fontSize: 16,
      lineHeight: 20,
      fontWeight: '900',
    },
    meta: {
      marginTop: 4,
      fontSize: 9,
      lineHeight: 14,
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 8,
    },
    chip: {
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    chipText: {
      fontSize: 8,
      fontWeight: '900',
    },
    metrics: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 13,
    },

    topMetrics: {
      marginTop: 0,
      marginBottom: 18,
    },

    topMetricsPhone: {
      flexWrap: 'nowrap',
      gap: 6,
      marginBottom: 10,
    },
    metric: {
      minWidth: 100,
      flexBasis: 120,
      flexGrow: 1,
      flexShrink: 1,
      borderWidth: 1,
      borderRadius: 13,
      padding: 11,
    },
    metricLabel: {
      fontSize: 8,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    metricValue: {
      marginTop: 3,
      fontSize: 12,
      fontWeight: '900',
    },
    actions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 14,
      paddingTop: 12,
      borderTopWidth: 1,
    },
    secondaryButton: {
      minHeight: 38,
      borderWidth: 1,
      borderRadius: 11,
      paddingHorizontal: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.82)',
      justifyContent: 'center',
      padding: 18,
    },
    modal: {
      alignSelf: 'center',
      width: '100%',
      maxWidth: 760,
      maxHeight: '92%',
      borderWidth: 1,
      borderRadius: 22,
      padding: 18,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 10,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '900',
    },
    close: {
      fontSize: 18,
      fontWeight: '900',
    },
    label: {
      marginTop: 10,
      marginBottom: 5,
      fontSize: 9,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    input: {
      minHeight: 46,
      borderWidth: 1,
      borderRadius: 13,
      paddingHorizontal: 12,
    },
    multiline: {
      minHeight: 96,
      borderWidth: 1,
      borderRadius: 13,
      padding: 12,
      textAlignVertical: 'top',
    },
    selectorGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 7,
    },
    selector: {
      minHeight: 40,
      paddingHorizontal: 11,
      borderWidth: 1,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    empty: {
      alignItems: 'center',
      paddingVertical: 42,
    },
    emptyTitle: {
      fontSize: 14,
      fontWeight: '900',
    },
    emptyText: {
      marginTop: 5,
      fontSize: 10,
      lineHeight: 16,
      textAlign: 'center',
      maxWidth: 460,
    },
  });
