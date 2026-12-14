import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from '../../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    selectButton: {
      minHeight: 48,
      borderWidth: 1,
      borderRadius: 13,
      paddingHorizontal: 13,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },

    selectButtonDisabled: {
      opacity: 0.55,
    },

    selectButtonText: {
      flex: 1,
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    selectPlaceholder: {
      color: '#777777',
      fontWeight: '600',
    },

    selectChevron: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '900',
    },

    modalBackdrop: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 18,
      backgroundColor: 'rgba(0,0,0,0.82)',

    },

    modalDismissArea: {
      ...StyleSheet.absoluteFillObject,
    },

    calendarModal: {
      width: '100%',
      maxWidth: 430,
      borderWidth: 1,
      borderRadius: 22,
      padding: 16,

    },

    calendarHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14,
    },

    calendarArrowButton: {
      width: 38,
      height: 38,
      borderRadius: 8,
      backgroundColor: '#282828',
      alignItems: 'center',
      justifyContent: 'center',
    },

    calendarArrow: {
      color: primaryColor,
      fontSize: 28,
      lineHeight: 30,
      fontWeight: '700',
    },

    calendarTitle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
      textTransform: 'capitalize',
    },

    calendarWeekRow: {
      flexDirection: 'row',
      marginBottom: 5,
    },

    calendarWeekDay: {
      width: '14.2857%',
      color: '#777777',
      fontSize: 10,
      fontWeight: '800',
      textAlign: 'center',
      paddingVertical: 5,
    },

    calendarGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },

    calendarDayCell: {
      width: '14.285%',
      aspectRatio: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 12,

    },

    calendarDayCellSelected: {
      backgroundColor: primaryColor,
    },

    calendarDayText: {
      color: '#D8D8D8',
      fontSize: 12,
      fontWeight: '700',
    },

    calendarDayTextSelected: {
      color: '#151515',
      fontWeight: '900',
    },

    todayButton: {
      minHeight: 40,
      marginTop: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: primaryColor,
      alignItems: 'center',
      justifyContent: 'center',
    },

    todayButtonText: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '900',
    },

    timeModal: {
      width: '100%',
      maxWidth: 430,
      maxHeight: '78%',
      borderWidth: 1,
      borderRadius: 22,
      overflow: 'hidden',

    },

    timeModalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#303030',
    },

    timeModalTitle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
    },

    closeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#292929',
      alignItems: 'center',
      justifyContent: 'center',
    },

    closeButtonText: {
      color: '#FFFFFF',
      fontSize: 22,
      lineHeight: 24,
    },

    timeOptionsScroll: {
      flexGrow: 0,
    },

    timeOptionsContent: {
      padding: 10,
    },

    timeOption: {
      minHeight: 48,
      paddingHorizontal: 14,
      borderBottomWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',

    },

    timeOptionSelected: {
      backgroundColor: withAlpha(primaryColor, 0.14),
      borderWidth: 1,
      borderColor: primaryColor,
    },

    timeOptionText: {
      color: '#E0E0E0',
      fontSize: 13,
      fontWeight: '800',
    },

    timeOptionTextSelected: {
      color: primaryColor,
    },

    timeOption24h: {
      color: '#777777',
      fontSize: 10,
      fontWeight: '700',
    },
    wheelModal: {
      width: '100%',
      maxWidth: 430,
      borderWidth: 1,
      borderRadius: 22,
      padding: 16,
    },

    wheelContainer: {
      height:
        220,
      flexDirection: 'row',
      position: 'relative',
      paddingHorizontal: 14,
      paddingVertical: 8,
    },

    wheelSelection: {
      position: 'absolute',
      left: 14,
      right: 14,
      top: 96,
      height: 44,
      borderRadius: 9,
      borderWidth: 1,
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
      opacity: 0.75,
    },

    wheelColumn: {
      flex: 1,
      height: 220,
      overflow: 'hidden',
    },

    wheelColumnLabel: {
      position: 'absolute',
      top: 4,
      left: 0,
      right: 0,
      zIndex: 2,
      color: '#777777',
      fontSize: 9,
      fontWeight: '900',
      textAlign: 'center',
    },

    wheelItem: {
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },

    wheelItemText: {
      color: '#777777',
      fontSize: 18,
      fontWeight: '700',
    },

    wheelItemTextSelected: {
      color: primaryColor,
      fontSize: 23,
      fontWeight: '900',
    },

    wheelPreview: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 4,
      paddingBottom: 12,
    },

    wheelPreviewText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
    },

    wheelConfirmButton: {
      minHeight: 48,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 14,

    },

    wheelConfirmButtonText: {
      color: '#151515',
      fontSize: 13,
      fontWeight: '900',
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
