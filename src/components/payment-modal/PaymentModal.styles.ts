import { DEFAULT_BRAND_PRIMARY, withAlpha } from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 18,
      backgroundColor: 'rgba(0, 0, 0, 0.82)',
    },

    container: {
      width: '100%',
      maxWidth: 560,
      borderRadius: 24,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#353535',
      backgroundColor: '#1B1B1B',
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 14 },
      shadowOpacity: 0.30,
      shadowRadius: 30,
      elevation: 22,
    },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 17,
      borderBottomWidth: 1,
      borderBottomColor: '#2D2D2D',
      backgroundColor: '#1E1E1E',
    },

    title: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '900',
    },

    closeButton: {
      width: 40,
      height: 40,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#3D3D3D',
      backgroundColor: '#272727',
    },

    closeButtonText: {
      color: '#FFFFFF',
      fontSize: 17,
      fontWeight: '700',
    },

    totalSection: {
      alignItems: 'center',
      margin: 16,
      marginBottom: 18,
      paddingVertical: 20,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: withAlpha(primaryColor, 0.30),
      backgroundColor: withAlpha(primaryColor, 0.08),
    },

    totalLabel: {
      color: '#9A9A9A',
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
    },

    totalAmount: {
      color: primaryColor,
      fontSize: 38,
      lineHeight: 44,
      fontWeight: '900',
      marginTop: 3,
    },

    sectionLabel: {
      color: '#E8E8E8',
      fontSize: 12,
      fontWeight: '900',
      marginHorizontal: 18,
      marginBottom: 9,
    },

    paymentMethodRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      paddingHorizontal: 18,
    },

    paymentMethodButton: {
      flexGrow: 1,
      flexBasis: 120,
      minHeight: 48,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#252525',
    },

    paymentMethodButtonSelected: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
    },

    paymentMethodText: {
      color: '#AFAFAF',
      fontSize: 12,
      fontWeight: '900',
    },

    paymentMethodTextSelected: {
      color: primaryColor,
    },

    cashSection: {
      paddingHorizontal: 18,
      paddingTop: 18,
    },

    inputLabel: {
      color: '#DCDCDC',
      fontSize: 11,
      fontWeight: '900',
      marginBottom: 7,
    },

    input: {
      minHeight: 52,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3E3E3E',
      paddingHorizontal: 14,
      color: '#FFFFFF',
      backgroundColor: '#252525',
      fontSize: 20,
      fontWeight: '800',
    },

    insufficientText: {
      color: '#FF6B6B',
      fontSize: 12,
      marginTop: 6,
    },

    changeSection: {
      marginTop: 14,
      padding: 14,
      borderRadius: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderColor: 'rgba(76,175,80,0.25)',
      backgroundColor: 'rgba(76,175,80,0.08)',
    },

    changeLabel: {
      color: '#CCCCCC',
      fontSize: 14,
      fontWeight: '600',
    },

    changeAmount: {
      color: '#4CAF50',
      fontSize: 24,
      fontWeight: '900',
    },

    cardMessage: {
      marginHorizontal: 18,
      marginTop: 18,
      padding: 14,
      borderRadius: 14,
      backgroundColor: '#242424',
      borderWidth: 1,
      borderColor: '#383838',
    },

    cardMessageText: {
      color: '#CCCCCC',
      fontSize: 13,
      lineHeight: 19,
      textAlign: 'center',
    },

    footer: {
      flexDirection: 'row',
      gap: 10,
      padding: 18,
      marginTop: 10,
      borderTopWidth: 1,
      borderTopColor: '#2D2D2D',
      backgroundColor: '#1E1E1E',
    },

    cancelButton: {
      flex: 1,
      minHeight: 48,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#414141',
      backgroundColor: '#272727',
    },

    cancelButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
    },

    confirmButton: {
      flex: 1.4,
      minHeight: 48,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: primaryColor,
      borderWidth: 1,
      borderColor: primaryColor,
    },

    confirmButtonDisabled: {
      backgroundColor: '#343434',
      borderColor: '#3E3E3E',
    },

    confirmButtonText: {
      color: '#111111',
      fontSize: 13,
      fontWeight: '900',
    },

    confirmButtonTextDisabled: {
      color: '#777777',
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
