import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from '../../theme/brandStyles';

import { StyleSheet } from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      minWidth: 0,
      backgroundColor: '#151515',
    },

    viewToolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
      marginTop: 10,
      marginBottom: 4,
      padding: 8,
      gap: 12,
      minWidth: 0,
      borderWidth: 1,
      borderColor: '#2C2C2C',
      borderRadius: 16,
      backgroundColor: '#1B1B1B',
    },

    viewToolbarNarrow: {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: 8,
    },

    viewToolbarHeading: {
      flexShrink: 0,
      paddingLeft: 5,
    },

    viewToolbarLabel: {
      color: '#D5D5D5',
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.0,
    },

    viewToolbarHint: {
      color: '#666666',
      fontSize: 9,
      fontWeight: '700',
      marginTop: 2,
    },

    viewButtonsScroll: {
      flexGrow: 0,
      flexShrink: 1,
      minWidth: 0,
      minHeight: 38,
    },

    viewButtonsScrollNarrow: {
      width: '100%',
      minHeight: 40,
      flexGrow: 0,
      flexShrink: 0,
    },

    viewButtons: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 6,
      paddingRight: 1,
    },

    viewButton: {
      minHeight: 36,
      paddingHorizontal: 11,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: 'transparent',
      backgroundColor: '#242424',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
    },

    viewButtonSelected: {
      backgroundColor: withAlpha(primaryColor, 0.13),
      borderColor: primaryColor,
    },

    viewButtonIcon: {
      color: '#777777',
      fontSize: 14,
      fontWeight: '900',
    },

    viewButtonIconSelected: {
      color: primaryColor,
    },

    viewButtonText: {
      color: '#9C9C9C',
      fontSize: 10,
      fontWeight: '900',
    },

    viewButtonTextSelected: {
      color: primaryColor,
    },

    menuList: {
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 40,
    },

    gridRow: {
      justifyContent: 'flex-start',
      gap: 12,
      marginBottom: 12,
    },

    productCard: {
      backgroundColor: '#1D1D1D',
      borderRadius: 18,
      borderWidth: 1,
      borderColor: '#303030',
      justifyContent: 'space-between',
      overflow: 'hidden',
      minWidth: 0,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.12,
      shadowRadius: 12,
      elevation: 3,
    },

    productCardLarge: {
      padding: 13,
      minHeight: 162,
    },

    productCardMedium: {
      padding: 11,
      minHeight: 146,
    },

    productCardCompact: {
      padding: 9,
      minHeight: 130,
    },

    productCardList: {
      width: '100%',
      minHeight: 108,
      padding: 11,
      marginBottom: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },

    productImage: {
      width: '100%',
      aspectRatio: 16 / 9,
      borderRadius: 13,
      marginBottom: 12,
      backgroundColor: '#262626',
    },

    productImageMedium: {
      borderRadius: 12,
      marginBottom: 9,
    },

    productImageCompact: {
      borderRadius: 11,
      marginBottom: 8,
    },

    productImageList: {
      width: 112,
      height: 78,
      aspectRatio: undefined,
      borderRadius: 12,
      marginBottom: 0,
      marginRight: 13,
      flexShrink: 0,
    },

    productImagePlaceholder: {
      width: '100%',
      aspectRatio: 16 / 9,
      borderRadius: 11,
      marginBottom: 12,
      backgroundColor: '#151515',
      borderWidth: 1,
      borderColor: '#292929',
      alignItems: 'center',
      justifyContent: 'center',
    },

    productImagePlaceholderText: {
      fontSize: 42,
    },

    productImagePlaceholderTextCompact: {
      fontSize: 28,
    },

    productImagePlaceholderTextList: {
      fontSize: 34,
    },

    cardInfo: {
      marginBottom: 10,
      minWidth: 0,
    },

    cardInfoList: {
      flex: 1,
      alignSelf: 'stretch',
      marginBottom: 0,
      justifyContent: 'center',
      minWidth: 0,
    },

    productName: {
      color: '#F5F5F5',
      fontSize: 17,
      lineHeight: 21,
      fontWeight: '900',
      marginBottom: 5,
    },

    productNameMedium: {
      fontSize: 15,
      lineHeight: 18,
    },

    productNameCompact: {
      fontSize: 13,
      lineHeight: 16,
      marginBottom: 4,
    },

    productDescription: {
      color: '#858585',
      fontSize: 12,
      lineHeight: 17,
    },

    productDescriptionMedium: {
      fontSize: 11,
      lineHeight: 15,
    },

    productDescriptionCompact: {
      fontSize: 10,
      lineHeight: 13,
    },

    cardPriceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto',
      minWidth: 0,
    },

    listPriceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
    },

    priceContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      flexShrink: 1,
    },

    productPrice: {
      color: primaryColor,
      fontSize: 20,
      fontWeight: '900',
    },

    productPriceCompact: {
      fontSize: 15,
    },

    addButton: {
      backgroundColor: withAlpha(primaryColor, 0.12),
      width: 40,
      height: 40,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: primaryColor,
      flexShrink: 0,
    },

    addButtonCompact: {
      width: 32,
      height: 32,
      borderRadius: 11,
    },

    addButtonText: {
      color: primaryColor,
      fontSize: 20,
      fontWeight: '900',
      marginTop: -2,
    },

    addButtonTextCompact: {
      fontSize: 17,
    },

    emptyState: {
      minHeight: 240,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      marginTop: 10,
      paddingHorizontal: 24,
      borderWidth: 1,
      borderColor: '#292929',
      borderRadius: 18,
      backgroundColor: '#191919',
    },

    emptyStateTitle: {
      color: '#D7D7D7',
      fontSize: 15,
      fontWeight: '900',
      textAlign: 'center',
    },

    emptyStateText: {
      color: '#777777',
      fontSize: 12,
      lineHeight: 17,
      textAlign: 'center',
      marginTop: 5,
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
