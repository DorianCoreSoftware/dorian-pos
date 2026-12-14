import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 18,
      backgroundColor: '#101010',
    },

    centerContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#121212',
    },

    header: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 18,
    },

    title: {
      color: '#FFFFFF',
      fontSize: 26,
      lineHeight: 31,
      fontWeight: '900',
    },

    subtitle: {
      color: '#8B8B8B',
      fontSize: 11,
      lineHeight: 17,
      marginTop: 4,
    },

    loadingText: {
      color: '#CCCCCC',
      marginTop: 12,
    },

    errorTitle: {
      color: '#FF6B6B',
      fontSize: 18,
      fontWeight: '800',
    },

    errorMessage: {
      color: '#CCCCCC',
      marginTop: 8,
      textAlign: 'center',
    },

    retryButton: {
      marginTop: 18,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: primaryColor,
    },

    retryButtonText: {
      color: '#171717',
      fontWeight: '900',
    },

    openCashCard: {
      width: '100%',
      maxWidth: 540,
      alignSelf: 'center',
      marginTop: 24,
      padding: 20,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#1B1B1B',
    },

    inputLabel: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '700',
      marginTop: 20,
      marginBottom: 7,
    },

    input: {
      minHeight: 52,
      paddingHorizontal: 14,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3E3E3E',
      color: '#FFFFFF',
      backgroundColor: '#242424',
      fontSize: 20,
      fontWeight: '800',
    },

    primaryButton: {
      marginTop: 16,
      minHeight: 50,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: primaryColor,
    },

    primaryButtonText: {
      color: '#171717',
      fontSize: 14,
      fontWeight: '900',
    },

    buttonDisabled: {
      opacity: 0.45,
    },

    openBadge: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 999,
      backgroundColor: 'rgba(76,175,80,0.10)',
      borderWidth: 1,
      borderColor: '#4CAF50',
    },

    openBadgeText: {
      color: '#4CAF50',
      fontSize: 12,
      fontWeight: '800',
    },

    summaryContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginBottom: 18,
    },

    summaryCard: {
      flexGrow: 1,
      flexBasis: 145,
      minWidth: 130,
      minHeight: 92,
      padding: 14,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#303030',
      backgroundColor: '#1B1B1B',
      justifyContent: 'space-between',
    },

    summaryLabel: {
      color: '#AAAAAA',
      fontSize: 12,
      fontWeight: '600',
    },

    summaryValue: {
      color: '#FFFFFF',
      fontSize: 22,
      fontWeight: '900',
    },

    closingCard: {
      flex: 1,
      padding: 18,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#1B1B1B',
    },

    closingHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      marginBottom: 18,
    },

    closingTitle: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '900',
    },

    totalSales: {
      color: primaryColor,
      fontSize: 16,
      fontWeight: '900',
    },

    cashCalculation: {
      padding: 14,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: '#303030',
      backgroundColor: '#202020',
    },

    calculationRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      marginVertical: 4,
    },

    calculationLabel: {
      color: '#AAAAAA',
      fontSize: 13,
    },

    calculationValue: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
    },

    calculationSeparator: {
      height: 1,
      backgroundColor: '#3A3A3A',
      marginVertical: 10,
    },

    expectedLabel: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '800',
    },

    expectedValue: {
      color: primaryColor,
      fontSize: 20,
      fontWeight: '900',
    },

    differenceContainer: {
      marginTop: 12,
      padding: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: '#353535',
      backgroundColor: '#202020',
    },

    differenceLabel: {
      color: '#CCCCCC',
      fontSize: 14,
      fontWeight: '700',
    },

    differenceValue: {
      fontSize: 22,
      fontWeight: '900',
    },

    differenceNeutral: {
      color: '#FFFFFF',
    },

    differencePositive: {
      color: '#4CAF50',
    },

    differenceNegative: {
      color: '#FF6B6B',
    },

    closeButton: {
      minHeight: 50,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
    },

    closeButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '900',
    },

    cashTabs: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 16,
      padding: 8,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: '#2D2D2D',
      backgroundColor: '#181818',
    },

    cashTab: {
      minHeight: 38,
      paddingHorizontal: 13,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: '#3B3B3B',
      backgroundColor: '#222222',
      alignItems: 'center',
      justifyContent: 'center',
    },

    cashTabActive: {
      backgroundColor: primaryColor,
    },

    cashTabText: {
      color: '#888888',
      fontSize: 12,
      fontWeight: '800',
    },

    cashTabTextActive: {
      color: '#171717',
    },

    historyScroll: {
      flex: 1,
    },

    historyContent: {
      paddingBottom: 30,
    },

    historyCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 30,
    },

    historyLoadingText: {
      color: '#AAAAAA',
      fontSize: 13,
      marginTop: 10,
    },

    historyEmptyIcon: {
      fontSize: 42,
    },

    historyEmptyTitle: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '900',
      marginTop: 8,
    },

    historyEmptyText: {
      color: '#888888',
      fontSize: 12,
      marginTop: 5,
    },

    historyCard: {
      padding: 14,
      marginBottom: 10,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#303030',
      backgroundColor: '#1B1B1B',
    },

    historyCardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    historyDate: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
    },

    historyOpenedAt: {
      color: '#777777',
      fontSize: 11,
      marginTop: 4,
    },

    closedBadge: {
      paddingHorizontal: 9,
      paddingVertical: 4,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#555555',
      backgroundColor: '#292929',
    },

    closedBadgeText: {
      color: '#AAAAAA',
      fontSize: 9,
      fontWeight: '900',
    },

    historySalesRow: {
      flexDirection: 'row',
      marginTop: 16,
      gap: 8,
    },

    historyMetric: {
      flex: 1,
      padding: 10,
      borderRadius: 8,
      backgroundColor: '#252525',
    },

    historyMetricLabel: {
      color: '#888888',
      fontSize: 10,
      fontWeight: '700',
    },

    historyMetricValue: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '800',
      marginTop: 5,
    },

    historyTotalValue: {
      color: primaryColor,
      fontSize: 16,
      fontWeight: '900',
      marginTop: 5,
    },

    historyDivider: {
      height: 1,
      marginVertical: 14,
      backgroundColor: '#333333',
    },

    historyCashGrid: {
      flexDirection: 'row',
      gap: 8,
    },

    historyCashItem: {
      flex: 1,
    },

    historyCashLabel: {
      color: '#777777',
      fontSize: 10,
      marginBottom: 4,
    },

    historyCashValue: {
      color: '#DDDDDD',
      fontSize: 13,
      fontWeight: '700',
    },

    historyDifference: {
      fontSize: 13,
      fontWeight: '900',
    },

    historyFilters: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 14,
      padding: 9,
      borderWidth: 1,
      borderColor: '#2D2D2D',
      borderRadius: 15,
      backgroundColor: '#181818',
    },

    historyFilterButton: {
      minHeight: 38,
      paddingHorizontal: 12,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: '#3B3B3B',
      backgroundColor: '#222222',
      alignItems: 'center',
      justifyContent: 'center',
    },

    historyFilterButtonActive: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
    },

    historyFilterText: {
      color: '#AAAAAA',
      fontSize: 11,
      fontWeight: '800',
    },

    historyFilterTextActive: {
      color: primaryColor,
    },

    historyDateRange: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16,
    },

    historyDateField: {
      flex: 1,
      minHeight: 58,
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: 9,
      borderWidth: 1,
      borderColor: '#555555',
      backgroundColor: '#1D1D1D',
      justifyContent: 'center',
    },

    historyDateLabel: {
      color: '#888888',
      fontSize: 9,
      fontWeight: '800',
      marginBottom: 4,
    },

    historyDateValue: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    historyDateSeparator: {
      color: primaryColor,
      fontSize: 18,
      fontWeight: '900',
    },

    historyListHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },

    historyListTitle: {
      color: '#FFFFFF',
      fontSize: 17,
      fontWeight: '900',
    },

    historyListCount: {
      color: '#777777',
      fontSize: 11,
    },

    historyCardRight: {
      alignItems: 'flex-end',
      gap: 8,
    },

    historyDetailHint: {
      color: primaryColor,
      fontSize: 10,
      fontWeight: '700',
    },

    historyModalOverlay: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 18,
      backgroundColor: 'rgba(0,0,0,0.82)',
    },

    historyModalOverlayPhone: {
      paddingHorizontal: 12,
      paddingVertical: 12,
    },

    historyModalContent: {
      width: '100%',
      maxWidth: 680,
      maxHeight: '92%',
      borderWidth: 1,
      borderColor: '#3A3A3A',
      borderRadius: 22,
      overflow: 'hidden',
      backgroundColor: '#1B1B1B',
    },

    historyModalContentPhone: {
      padding: 14,
      borderRadius: 12,
    },

    historyModalHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: 14,
    },

    historyModalTitle: {
      color: '#FFFFFF',
      fontSize: 23,
      fontWeight: '900',
    },

    historyModalSubtitle: {
      color: '#999999',
      fontSize: 12,
      marginTop: 4,
    },

    historyModalClose: {
      width: 36,
      height: 36,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 18,
      borderWidth: 1,
      borderColor: '#444444',
      backgroundColor: '#292929',
    },

    historyModalCloseText: {
      color: '#CCCCCC',
      fontSize: 15,
      fontWeight: '900',
    },

    historyModalScroll: {
      flexGrow: 0,
    },

    historyModalScrollContent: {
      paddingBottom: 8,
    },

    historyModalStatusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14,
    },

    historyModalId: {
      color: '#666666',
      fontSize: 10,
      fontWeight: '700',
    },

    historyModalSection: {
      marginBottom: 14,
    },

    historyModalSectionTitle: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '900',
      marginBottom: 7,
      textTransform: 'uppercase',
    },

    historyModalSectionBody: {
      padding: 12,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#242424',
    },

    historyModalDetailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 34,
      borderBottomWidth: 1,
      borderBottomColor: '#303030',
    },

    historyModalDetailLabel: {
      color: '#999999',
      fontSize: 12,
    },

    historyModalDetailValue: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'right',
    },

    historyModalDetailValueHighlighted: {
      color: primaryColor,
      fontSize: 14,
      fontWeight: '900',
      textAlign: 'right',
    },

    historyModalDifferenceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 42,
      marginTop: 4,
    },

    historyModalDifferenceLabel: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    historyModalDifferenceValue: {
      fontSize: 18,
      fontWeight: '900',
    },

    historyModalDoneButton: {
      minHeight: 44,
      marginTop: 14,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: primaryColor,
    },

    historyModalDoneButtonText: {
      color: '#171717',
      fontSize: 13,
      fontWeight: '900',
    },

    containerPhone: {
  padding:
    12,
},

cashTabsPhone: {
  alignSelf:
    'stretch',

  flexWrap:
    'wrap',
},

cashTabPhone: {
  minWidth:
    0,

  width:
    '50%',

  paddingHorizontal:
    6,

  paddingVertical:
    10,
},

cashTabTextSmall: {
  fontSize:
    10,
},

summaryContainerPhone: {
  flexWrap:
    'wrap',
},

summaryCardPhone: {
  flex:
    0,

  width:
    '48%',
},

headerPhone: {
  alignItems:
    'flex-start',

  gap:
    10,
},

closingHeaderPhone: {
  alignItems:
    'flex-start',

  gap:
    8,
},

promoScrollContent: {
  flexGrow:
    1,

  paddingBottom:
    30,
},

promoCard: {
  width:
    '100%',

  maxWidth:
    900,

  alignSelf:
    'center',

  padding:
    22,

  borderRadius:
    14,

  borderWidth:
    1,

  borderColor:
    '#393939',

  backgroundColor:
    '#1D1D1D',
},

promoCardPhone: {
  padding:
    14,

  borderRadius:
    10,
},

promoTitle: {
  color:
    '#FFFFFF',

  fontSize:
    24,

  fontWeight:
    '900',
},

promoSubtitle: {
  color:
    '#999999',

  fontSize:
    13,

  lineHeight:
    19,

  marginTop:
    5,

  marginBottom:
    20,
},

promoInputLabel: {
  color:
    '#CCCCCC',

  fontSize:
    11,

  fontWeight:
    '800',

  marginBottom:
    6,

  textTransform:
    'uppercase',
},

promoInput: {
  minHeight:
    48,

  paddingHorizontal:
    13,

  borderRadius:
    8,

  borderWidth:
    1,

  borderColor:
    '#555555',

  backgroundColor:
    '#252525',

  color:
    '#FFFFFF',

  fontSize:
    16,

  fontWeight:
    '800',
},

promoSectionTitle: {
  color:
    '#FFFFFF',

  fontSize:
    15,

  fontWeight:
    '900',

  marginTop:
    24,

  marginBottom:
    10,
},

rewardGrid: {
  flexDirection:
    'row',

  flexWrap:
    'wrap',

  gap:
    10,
},

rewardGridPhone: {
  flexDirection:
    'column',
},

rewardButton: {
  minHeight:
    48,

  minWidth:
    180,

  paddingHorizontal:
    15,

  paddingVertical:
    10,

  borderRadius:
    9,

  borderWidth:
    1,

  borderColor:
    '#444444',

  backgroundColor:
    '#242424',

  alignItems:
    'center',

  justifyContent:
    'center',
},

rewardButtonPhone: {
  width:
    '100%',

  minWidth:
    0,
},

rewardButtonActive: {
  borderColor:
    primaryColor,

  backgroundColor:
    withAlpha(primaryColor, 0.14),
},

rewardButtonText: {
  color:
    '#AAAAAA',

  fontSize:
    12,

  fontWeight:
    '800',

  textAlign:
    'center',
},

rewardButtonTextActive: {
  color:
    primaryColor,
},

promoWarning: {
  marginTop:
    20,

  padding:
    12,

  borderRadius:
    8,

  borderWidth:
    1,

  borderColor:
    withAlpha(primaryColor, 0.53),

  backgroundColor:
    withAlpha(primaryColor, 0.12),
},

promoWarningText: {
  color:
    '#FFD54F',

  fontSize:
    12,

  lineHeight:
    18,
},

promoPrimaryButton: {
  minHeight:
    52,

  marginTop:
    18,

  borderRadius:
    9,

  alignItems:
    'center',

  justifyContent:
    'center',

  backgroundColor:
    primaryColor,
},

promoPrimaryButtonText: {
  color:
    '#171717',

  fontSize:
    14,

  fontWeight:
    '900',
},

  });

export let styles =
  createStyles(
    DEFAULT_BRAND_PRIMARY,
  );

export function setBrandPrimaryColor(
  primaryColor: string,
): void {
  styles =
    createStyles(
      primaryColor,
    );
}
