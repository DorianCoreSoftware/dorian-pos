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
    },

    viewToolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 10,
      gap: 14,
      minWidth: 0,
    },

    viewToolbarNarrow: {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: 8,
    },

    viewToolbarHeading: {
      flexShrink: 0,
    },

    viewToolbarLabel: {
      color: '#B8B8B8',
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.9,
    },

    viewToolbarHint: {
      color: '#646464',
      fontSize: 9,
      fontWeight: '600',
      marginTop: 2,
    },

    viewButtonsScroll: {
      flexGrow: 0,
      flexShrink: 1,
      minWidth: 0,
      minHeight: 42,
    },

    viewButtonsScrollNarrow: {
      width: '100%',
      minHeight: 44,
      flexGrow: 0,
      flexShrink: 0,
    },

    viewButtons: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 8,
      paddingRight: 2,
    },

    viewButton: {
      minHeight: 40,
      paddingHorizontal: 12,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#1B1B1B',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    },

    viewButtonSelected: {
      backgroundColor: withAlpha(primaryColor, 0.11),
      borderColor: primaryColor,
    },

    viewButtonIcon: {
      color: '#808080',
      fontSize: 15,
      fontWeight: '900',
    },

    viewButtonIconSelected: {
      color: primaryColor,
    },

    viewButtonText: {
      color: '#9A9A9A',
      fontSize: 11,
      fontWeight: '800',
    },

    viewButtonTextSelected: {
      color: primaryColor,
    },

    menuList: {
      paddingHorizontal: 16,
      paddingTop: 6,
      paddingBottom: 40,
    },

    gridRow: {
      justifyContent: 'flex-start',
      gap: 12,
      marginBottom: 12,
    },

    productCard: {
      backgroundColor: '#1B1B1B',
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#303030',
      justifyContent: 'space-between',
      overflow: 'hidden',
      minWidth: 0,
    },

    productCardLarge: {
      padding: 13,
      minHeight: 158,
    },

    productCardMedium: {
      padding: 11,
      minHeight: 142,
    },

    productCardCompact: {
      padding: 9,
      minHeight: 126,
    },

    productCardList: {
      width: '100%',
      minHeight: 105,
      padding: 11,
      marginBottom: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },

    productImage: {
      width: '100%',
      aspectRatio: 16 / 9,
      borderRadius: 11,
      marginBottom: 12,
      backgroundColor: '#262626',
    },

    productImageMedium: {
      borderRadius: 10,
      marginBottom: 9,
    },

    productImageCompact: {
      borderRadius: 9,
      marginBottom: 8,
    },

    productImageList: {
      width: 112,
      height: 78,
      aspectRatio: undefined,
      borderRadius: 10,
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
      backgroundColor: '#262626',
      width: 38,
      height: 38,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#414141',
      flexShrink: 0,
    },

    addButtonCompact: {
      width: 30,
      height: 30,
      borderRadius: 10,
    },

    addButtonText: {
      color: '#FFF',
      fontSize: 20,
      fontWeight: '900',
      marginTop: -2,
    },

    addButtonTextCompact: {
      fontSize: 17,
    },

    emptyState: {
      minHeight: 220,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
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
