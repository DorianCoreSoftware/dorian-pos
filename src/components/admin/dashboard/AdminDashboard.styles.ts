import {
  StyleSheet,
} from 'react-native';

export const styles =
  StyleSheet.create({
    container: {
      flex: 1,
    },

    header: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 14,
      marginBottom: 12,
    },

    title: {
      fontSize: 26,
      lineHeight: 31,
      fontWeight: '900',
    },

    subtitle: {
      marginTop: 5,
      fontSize: 11,
      lineHeight: 17,
      maxWidth: 680,
    },

    periodRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 12,
    },

    periodButton: {
      minHeight: 44,
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 13,
      alignItems: 'center',
      justifyContent: 'center',
    },

    periodText: {
      fontSize: 12,
      fontWeight: '900',
    },

    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },

    heroCard: {
      flexGrow: 1,
      flexBasis: 230,
      minWidth: 180,
      borderWidth: 1,
      borderRadius: 20,
      padding: 16,
    },

    card: {
      flexGrow: 1,
      flexBasis: 180,
      minWidth: 160,
      borderWidth: 1,
      borderRadius: 16,
      padding: 14,
    },

    cardLabel: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
    },

    heroValue: {
      marginTop: 7,
      fontSize: 28,
      lineHeight: 34,
      fontWeight: '900',
    },

    cardValue: {
      marginTop: 6,
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '900',
    },

    comparison: {
      marginTop: 6,
      fontSize: 12,
      fontWeight: '800',
    },

    helper: {
      marginTop: 6,
      fontSize: 11,
      lineHeight: 15,
    },

    section: {
      marginTop: 24,
    },

    sectionTitle: {
      marginBottom: 11,
      fontSize: 15,
      lineHeight: 19,
      fontWeight: '900',
    },

    alertCard: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      borderWidth: 1,
      borderRadius: 16,
      padding: 14,
      marginTop: 9,
    },

    alertInfo: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 160,
    },

    alertTitle: {
      fontSize: 11,
      fontWeight: '900',
    },

    alertText: {
      marginTop: 3,
      fontSize: 11,
      lineHeight: 14,
    },

    badge: {
      minWidth: 42,
      minHeight: 32,
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },

    badgeText: {
      fontSize: 11,
      fontWeight: '900',
    },

    chartCard: {
      borderWidth: 1,
      borderRadius: 20,
      padding: 16,
    },

    chartHeader: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12,
    },

    chartTitle: {
      fontSize: 11,
      fontWeight: '900',
    },

    chartHint: {
      fontSize: 8,
      lineHeight: 12,
    },

    barsRow: {
      height: 168,
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-start',
      gap: 4,
      overflow: 'hidden',
    },

    barItem: {
      flexGrow: 1,
      flexShrink: 1,
      flexBasis: 0,
      maxWidth: 64,
      height: 150,
      alignItems: 'center',
      justifyContent: 'flex-end',
    },

    barTrack: {
      width: '72%',
      minWidth: 8,
      maxWidth: 44,
      height: 122,
      maxHeight: 122,
      justifyContent: 'flex-end',
      borderRadius: 7,
      overflow: 'hidden',
    },

    barFill: {
      width: '100%',
      minHeight: 3,
      maxHeight: 122,
      borderRadius: 7,
    },

    barLabel: {
      marginTop: 5,
      fontSize: 7,
      textAlign: 'center',
    },

    compareGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 10,
    },

    comparePill: {
      flexGrow: 1,
      flexBasis: 150,
      minWidth: 130,
      borderWidth: 1,
      borderRadius: 13,
      padding: 12,
    },

    compareLabel: {
      fontSize: 8,
      fontWeight: '900',
      textTransform: 'uppercase',
    },

    compareValue: {
      marginTop: 4,
      fontSize: 14,
      fontWeight: '900',
    },

    productRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 12,
      borderBottomWidth: 1,
    },

    productRank: {
      width: 26,
      fontSize: 12,
      fontWeight: '900',
      textAlign: 'center',
    },

    productInfo: {
      flex: 1,
      minWidth: 0,
    },

    productName: {
      fontSize: 12,
      fontWeight: '900',
    },

    productMeta: {
      marginTop: 2,
      fontSize: 8,
    },

    productRevenue: {
      fontSize: 12,
      fontWeight: '900',
    },

    emptyState: {
      paddingVertical: 22,
      alignItems: 'center',
    },

    emptyText: {
      fontSize: 11,
      textAlign: 'center',
      lineHeight: 14,
    },

    footer: {
      marginTop: 16,
      paddingBottom: 30,
    },

    footerText: {
      fontSize: 8,
      lineHeight: 13,
    },

    loading: {
      paddingVertical: 48,
      alignItems: 'center',
    },

    errorBox: {
      borderWidth: 1,
      borderRadius: 12,
      padding: 14,
    },

    errorText: {
      fontSize: 12,
      lineHeight: 16,
    },

    refreshButton: {
      marginTop: 10,
      alignSelf: 'flex-start',
      minHeight: 44,
      paddingHorizontal: 13,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
    },

    refreshText: {
      fontSize: 11,
      fontWeight: '900',
    },
  });
