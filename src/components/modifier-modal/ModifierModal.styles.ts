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
    /*
     * ============================
     * MODAL
     * ============================
     */

    modalBackdrop: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.82)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },

    modalBackdropPhone: {
      padding:
        10,
    },

    modalContent: {
      width: '48%',
      maxWidth: 760,
      maxHeight: '90%',
      backgroundColor: '#1B1B1B',
      borderRadius: 24,
      padding: 22,
      borderWidth: 1,
      borderColor: '#343434',
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 14 },
      shadowOpacity: 0.30,
      shadowRadius: 30,
      elevation: 22,
    },

    modalContentPhone: {
      width: '96%',
      maxWidth: 560,
      maxHeight: '95%',
      padding: 15,
      borderRadius: 20,
    },

    modalContentSmallPhone: {
      width: '98%',
      padding: 12,
      borderRadius: 18,
    },

    modalContentShort: {
      maxHeight:
        '96%',
    },

    modalHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      paddingBottom: 14,
      marginBottom: 4,
      borderBottomWidth: 1,
      borderBottomColor: '#2C2C2C',
    },

    modalHeaderText: {
      flex:
        1,

      minWidth:
        0,
    },

    modalTitle: {
      color: '#FFFFFF',
      fontSize: 22,
      lineHeight: 27,
      fontWeight: '900',
      marginBottom: 5,
    },

    modalTitlePhone: {
      fontSize: 19,
      lineHeight: 24,
    },

    modalSubtitle: {
      color: '#8F8F8F',
      fontSize: 12,
      marginBottom: 0,
      lineHeight: 17,
      fontWeight: '600',
    },

    modalSubtitlePhone: {
      fontSize: 11,
      lineHeight: 16,
      marginBottom: 0,
    },

    /*
     * ============================
     * SCROLL
     * ============================
     */

    modalScroll: {
      flexShrink:
        1,
    },

    modalScrollContent: {
      paddingTop: 12,
      paddingBottom: 16,
    },

    /*
     * ============================
     * LOADING / ERROR
     * ============================
     */

    loadingContainer: {
      minHeight: 160,
      paddingVertical: 28,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
      backgroundColor: '#202020',
      borderWidth: 1,
      borderColor: '#2E2E2E',
    },

    loadingText: {
      marginTop:
        10,

      color:
        '#FFFFFF',
    },

    errorText: {
      color: '#FF7A7A',
      textAlign: 'center',
      marginVertical: 16,
      padding: 12,
      borderRadius: 12,
      backgroundColor: 'rgba(255,82,82,0.08)',
      borderWidth: 1,
      borderColor: 'rgba(255,82,82,0.25)',
    },

    /*
     * ============================
     * MODIFICADORES
     * ============================
     */

    requiredSection: {
      marginVertical: 9,
      width: '100%',
      padding: 12,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#2E2E2E',
      backgroundColor: '#202020',
    },

    sectionLabel: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '900',
      color: '#EDEDED',
      marginBottom: 10,
      letterSpacing: 0.2,
    },

    optionsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      gap: 8,
    },

    optionsContainerHorizontal: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },

    optionsContainerPhone: {
      flexDirection:
        'column',

      flexWrap:
        'nowrap',

      gap:
        8,
    },

    optionButton: {
      minHeight: 44,
      flex: 1,
      minWidth: 120,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3A3A3A',
      backgroundColor: '#262626',
      alignItems: 'center',
      justifyContent: 'center',
    },

    optionButtonChip: {
      minHeight: 40,
      minWidth: 96,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#3A3A3A',
      backgroundColor: '#262626',
      alignItems: 'center',
      justifyContent: 'center',
    },

    optionButtonChipTablet: {
      minWidth:
        '45%',

      flexGrow:
        1,
    },

    optionButtonChipPhone: {
      width:
        '100%',

      minWidth:
        0,

      borderRadius:
        10,
    },

    optionButtonSelected: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
    },

    optionText: {
      color: '#B0B0B0',
      fontSize: 12,
      fontWeight: '800',
      textAlign: 'center',
    },

    optionTextPhone: {
      fontSize:
        13,
    },

    optionTextSelected: {
      color: primaryColor,
      fontWeight: '900',
    },

    /*
     * ============================
     * NOTAS
     * ============================
     */


    cookingSection: {
      marginTop: 10,
      padding: 12,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#2E2E2E',
      backgroundColor: '#202020',
    },

    cookingOptions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },

    cookingOption: {
      minHeight: 40,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#3A3A3A',
      backgroundColor: '#262626',
      alignItems: 'center',
      justifyContent: 'center',
    },

    airFryerWarning: {
      marginTop: 8,
      padding: 10,
      borderRadius: 11,
      color: '#E8C86A',
      backgroundColor: 'rgba(232,200,106,0.08)',
      fontSize: 10,
      lineHeight: 15,
    },

    notesLabel: {
      color: '#D8D8D8',
      fontSize: 12,
      fontWeight: '900',
      marginTop: 12,
      marginBottom: 7,
    },

    notesInput: {
      minHeight: 86,
      borderWidth: 1,
      borderColor: '#3A3A3A',
      borderRadius: 14,
      backgroundColor: '#242424',
      color: '#FFFFFF',
      paddingHorizontal: 13,
      paddingVertical: 11,
      fontSize: 13,
      lineHeight: 18,
      textAlignVertical: 'top',
    },

    notesInputPhone: {
      minHeight:
        72,

      maxHeight:
        110,

      fontSize:
        13,
    },

    /*
     * ============================
     * ACCIONES
     * ============================
     */

    modalActions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 14,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: '#2C2C2C',
    },

    modalActionsPhone: {
      flexDirection:
        'column',

      gap:
        8,
    },

    modalActionButtonPhone: {
      flex:
        0,

      width:
        '100%',
    },

    modalCancelBtn: {
      flex: 1,
      minHeight: 48,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: '#414141',
      backgroundColor: '#252525',
      alignItems: 'center',
      justifyContent: 'center',
    },

    modalCancelText: {
      color: '#E5E5E5',
      fontSize: 13,
      fontWeight: '900',
    },

    modalAddBtn: {
      flex: 1.35,
      minHeight: 48,
      borderRadius: 14,
      backgroundColor: primaryColor,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: primaryColor,
    },

    modalAddText: {
      color: '#111111',
      fontSize: 13,
      fontWeight: '900',
    },

    /*
     * ============================
     * DISABLED
     * ============================
     */

    modalAddBtnDisabled: {
      backgroundColor: '#343434',
      borderColor: '#3E3E3E',
      opacity: 0.72,
    },

    modalAddTextDisabled: {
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
