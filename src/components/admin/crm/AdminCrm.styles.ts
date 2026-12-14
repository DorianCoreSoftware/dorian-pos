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
    headerText: {
      flex: 1,
      minWidth: 220,
    },

    headerPhone: {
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
      maxWidth: 700,
    },
    toolbar: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 9,
      marginBottom: 14,
      padding: 9,
      borderWidth: 1,
      borderRadius: 15,
    },

    toolbarPhone: {
      gap: 7,
      marginBottom: 10,
    },

    directoryPanel: {
      marginBottom: 14,
      borderWidth: 1,
      borderRadius: 16,
      overflow: 'hidden',
    },

    directoryHeader: {
      minHeight: 62,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingHorizontal: 14,
      paddingVertical: 11,
    },

    directoryHeaderText: {
      flex: 1,
      minWidth: 0,
    },

    directoryTitle: {
      fontSize: 15,
      fontWeight: '900',
    },

    directorySubtitle: {
      marginTop: 4,
      fontSize: 10,
      lineHeight: 15,
    },

    directoryCount: {
      minWidth: 38,
      height: 38,
      borderWidth: 1,
      borderRadius: 19,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8,
    },

    directoryCountText: {
      fontSize: 12,
      fontWeight: '900',
    },

    directoryChevron: {
      width: 22,
      textAlign: 'center',
      fontSize: 12,
      fontWeight: '900',
    },

    cardDesktop: {
      width: '48.8%',
      flexGrow: 0,
      flexShrink: 0,
    },

    loadMoreButton: {
      minHeight: 42,
      borderWidth: 1,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 13,
      marginTop: 4,
    },

    toolbarActionPhone: {
      minHeight: 36,
      flexGrow: 1,
      paddingHorizontal: 10,
    },
    search: {
      flexGrow: 1,
      minWidth: 220,
      minHeight: 46,
      borderWidth: 1,
      borderRadius: 13,
      paddingHorizontal: 12,
      fontSize: 12,
    },

    searchPhone: {
      width: '100%',
      minWidth: '100%',
      minHeight: 40,
    },
    button: {
      minHeight: 42,
      paddingHorizontal: 13,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      fontSize: 10,
      fontWeight: '900',
    },
    toggle: {
      minHeight: 42,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    segmentBar: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 16,
    },

    segmentBarPhone: {
      flexWrap: 'nowrap',
      gap: 7,
      paddingRight: 10,
      marginBottom: 10,
    },

    segmentScrollPhone: {
      flexGrow: 0,
      flexShrink: 0,
    },
    segmentButton: {
      minHeight: 36,
      paddingHorizontal: 11,
      borderWidth: 1,
      borderRadius: 999,
      alignItems: 'center',
      justifyContent: 'center',
    },
    segmentButtonText: {
      fontSize: 9,
      fontWeight: '900',
    },
    list: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
      paddingBottom: 24,
    },
    card: {
      width: '100%',
      borderWidth: 1,
      borderRadius: 16,
      padding: 14,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12,
      marginBottom: 10,
    },
    info: {
      flex: 1,
    },
    customerName: {
      fontSize: 16,
      lineHeight: 20,
      fontWeight: '900',
    },
    meta: {
      marginTop: 4,
      fontSize: 10,
      lineHeight: 15,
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
      fontSize: 9,
      fontWeight: '800',
    },
    metrics: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 13,
    },

    metricsPhone: {
      flexWrap: 'nowrap',
      gap: 6,
      marginTop: 6,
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
      fontSize: 13,
      fontWeight: '900',
    },
    empty: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: 44,
    },
    emptyTitle: {
      fontSize: 14,
      fontWeight: '900',
    },
    emptyText: {
      marginTop: 5,
      fontSize: 11,
      textAlign: 'center',
      lineHeight: 16,
      maxWidth: 420,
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
      maxWidth: 720,
      maxHeight: '92%',
      borderWidth: 1,
      borderRadius: 22,
      padding: 18,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12,
      marginBottom: 14,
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
    notes: {
      minHeight: 92,
      borderWidth: 1,
      borderRadius: 13,
      padding: 12,
      textAlignVertical: 'top',
    },
    section: {
      marginTop: 14,
      borderWidth: 1,
      borderRadius: 10,
      padding: 12,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '900',
      marginBottom: 7,
    },
    row: {
      paddingVertical: 9,
      borderBottomWidth: 1,
    },
    rowTitle: {
      fontSize: 11,
      fontWeight: '800',
    },
    rowMeta: {
      marginTop: 3,
      fontSize: 9,
      lineHeight: 14,
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      flexWrap: 'wrap',
      gap: 9,
      marginTop: 16,
      paddingBottom: 8,
    },
    secondary: {
      minHeight: 42,
      borderWidth: 1,
      borderRadius: 9,
      paddingHorizontal: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    inactive: {
      opacity: 0.55,
    },
  });
