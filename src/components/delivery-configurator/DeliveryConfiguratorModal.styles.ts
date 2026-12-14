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

    modalContainer: {
      width: '94%',
      maxWidth: 700,
      maxHeight: '94%',
      backgroundColor: '#1B1B1B',
      borderRadius: 24,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#353535',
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
      paddingVertical: 17,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: '#2D2D2D',
      backgroundColor: '#1E1E1E',
    },

    headerTextContainer: {
      flex:
        1,

      paddingRight:
        12,
    },

    title: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '900',
    },

    subtitle: {
      color: '#8F8F8F',
      fontSize: 11,
      lineHeight: 16,
      marginTop: 3,
      fontWeight: '600',
    },

    closeButton: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      backgroundColor: '#272727',
    },

    closeButtonText: {
      color:
        '#FFFFFF',

      fontSize:
        17,

      fontWeight:
        '700',
    },

    scrollView: {
      flexGrow:
        0,

      flexShrink:
        1,
    },

    scrollContent: {
      padding: 18,
      paddingBottom: 30,
    },

    sectionTitle: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '900',
      marginTop: 10,
      marginBottom: 11,
      letterSpacing: 0.55,
      textTransform: 'uppercase',
    },

    row: {
      flexDirection:
        'row',

      gap:
        12,
    },

    rowField: {
      flex:
        1,
    },

    inputContainer: {
      marginBottom: 13,
    },

    inputLabel: {
      color: '#DCDCDC',
      fontSize: 11,
      fontWeight: '900',
      marginBottom: 7,
    },

    inputLabelDisabled: {
      color:
        '#777777',
    },

    input: {
      minHeight: 50,
      paddingVertical: 11,
      paddingHorizontal: 13,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      backgroundColor: '#252525',
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
    },

    inputDisabled: {
      backgroundColor:
        '#181818',

      borderColor:
        '#292929',

      color:
        '#7E7E7E',

      opacity:
        0.85,
    },

    multilineInput: {
      minHeight: 96,
      textAlignVertical: 'top',
    },

    inputError: {
      borderColor:
        '#FF5252',
    },

    errorText: {
      color:
        '#FF6B6B',

      fontSize:
        11,

      marginTop:
        5,
    },

    characterCounter: {
      color:
        '#777777',

      fontSize:
        10,

      marginTop:
        4,

      textAlign:
        'right',
    },

    footer: {
      flexDirection: 'row',
      gap: 10,
      padding: 18,
      borderTopWidth: 1,
      borderTopColor: '#2D2D2D',
      backgroundColor: '#1E1E1E',
    },

    cancelButton: {
      flex: 1,
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 14,
      borderWidth: 1,
      borderColor: '#414141',
      backgroundColor: '#272727',
    },

    cancelButtonText: {
      color:
        '#FFFFFF',

      fontSize:
        14,

      fontWeight:
        '600',
    },

    confirmButton: {
      flex: 1.4,
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 14,
      backgroundColor: primaryColor,
      borderWidth: 1,
      borderColor: primaryColor,
    },

    confirmButtonDisabled: {
      backgroundColor: '#343434',
      borderColor: '#3E3E3E',
    },

    confirmButtonText: {
      color:
        '#1B1B1B',

      fontSize:
        14,

      fontWeight:
        '800',
    },

    confirmButtonTextDisabled: {
      color:
        '#999999',
    },

    quotingBox: {
      marginTop: 10,
      padding: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: withAlpha(primaryColor, 0.24),
      backgroundColor: withAlpha(primaryColor, 0.08),
    },

    quotingText: {
      color:
        '#BDBDBD',

      fontSize:
        13,
    },

    deliveryAvailableBox: {
      marginTop: 12,
      padding: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: 'rgba(76,175,80,0.28)',
      backgroundColor: 'rgba(76,175,80,0.08)',
    },

    deliveryUnavailableBox: {
      marginTop: 12,
      padding: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: 'rgba(255,82,82,0.28)',
      backgroundColor: 'rgba(255,82,82,0.08)',
    },

    deliveryAvailableTitle: {
      color:
        '#73D887',

      fontSize:
        15,

      fontWeight:
        '800',

      marginBottom:
        4,
    },

    deliveryUnavailableTitle: {
      color:
        '#FF8A8A',

      fontSize:
        15,

      fontWeight:
        '800',

      marginBottom:
        4,
    },

    deliveryInfoText: {
      color:
        '#D0D0D0',

      fontSize:
        13,

      marginTop:
        3,
    },

    deliveryExtraText: {
      color:
        primaryColor,

      fontSize:
        13,

      fontWeight:
        '700',

      marginTop:
        3,
    },

    deliveryFreeExtraText: {
      color:
        '#73D887',

      fontSize:
        13,

      marginTop:
        3,
    },

    deliveryTotalText: {
      color:
        '#FFFFFF',

      fontSize:
        15,

      fontWeight:
        '800',

      marginTop:
        6,
    },

    deliveryErrorBox: {
      marginTop: 12,
      padding: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: 'rgba(255,82,82,0.28)',
      backgroundColor: 'rgba(255,82,82,0.08)',
    },

    deliveryErrorText: {
      color:
        '#FF8A8A',

      fontSize:
        13,

      lineHeight:
        18,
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
