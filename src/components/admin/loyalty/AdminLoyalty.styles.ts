import { DEFAULT_BRAND_PRIMARY } from '../../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },

    contentContainer: {
      paddingBottom: 40,
    },

    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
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
      fontSize: 26,
      lineHeight: 31,
      fontWeight: '900',
    },

    subtitle: {
      marginTop: 4,
      fontSize: 11,
      lineHeight: 17,
    },

    errorText: {
      color: '#FF5252',
      marginBottom: 15,
      fontWeight: '700',
    },

    card: {
      borderWidth: 1,
      borderRadius: 18,
      padding: 16,
      marginBottom: 14,
    },

    cardTitle: {
      color: '#FFFFFF',
      fontSize: 17,
      fontWeight: '900',
    },

    cardSubtitle: {
      color: '#999999',
      fontSize: 12,
      marginTop: 4,
    },

    switchRow: {
      minHeight: 58,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      padding: 12,
      borderWidth: 1,
      borderRadius: 14,
    },

    switchTextContainer: {
      flex: 1,
    },

    fieldsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 12,
    },

    fieldsRowPhone: {
      flexDirection: 'column',
    },

    field: {
      flex: 1,
    },

    label: {
      color: '#BBBBBB',
      fontSize: 12,
      fontWeight: '700',
      marginBottom: 6,
      marginTop: 10,
    },

    input: {
      minHeight: 48,
      borderWidth: 1,
      borderRadius: 13,
      paddingHorizontal: 12,
    },

    multilineInput: {
      minHeight: 85,
      paddingTop: 12,
      textAlignVertical: 'top',
    },

    primaryButton: {
      minHeight: 48,
      paddingHorizontal: 16,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
    },

    primaryButtonText: {
      color: '#111111',
      fontSize: 13,
      fontWeight: '900',
    },

    rewardsHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      marginTop: 18,
      marginBottom: 12,
    },

    rewardsHeaderPhone: {
      flexDirection: 'column',
      alignItems: 'stretch',
    },

    sectionTitle: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '900',
    },

    sectionSubtitle: {
      color: '#888888',
      fontSize: 12,
      marginTop: 3,
    },

    addButton: {
      minHeight: 42,
      paddingHorizontal: 13,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },

    addButtonPhone: {
      width: '100%',
      marginTop: 4,
    },

    addButtonText: {
      color: '#111111',
      fontWeight: '900',
      fontSize: 12,
    },

    rewardCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      padding: 13,
      marginBottom: 9,
      borderWidth: 1,
      borderRadius: 15,
    },

    rewardCardDragging: {
      opacity: 0.92,
      borderColor: primaryColor,
    },

    rewardDragColumn: {
      alignItems: 'center',
      justifyContent: 'center',
    },

    dragHandleButton: {
      width: 44,
      minHeight: 54,
      borderWidth: 1,
      borderColor: '#454545',
      borderRadius: 9,
      backgroundColor: '#232323',
      alignItems: 'center',
      justifyContent: 'center',
    },

    dragHandleButtonActive: {
      borderColor: primaryColor,
      backgroundColor: '#2B2718',
    },

    dragHandle: {
      color: primaryColor,
      fontSize: 24,
      fontWeight: '900',
      lineHeight: 26,
    },

    rewardInfo: {
      flex: 1,
      minWidth: 0,
    },

    rewardName: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '900',
    },

    rewardDescription: {
      color: '#999999',
      fontSize: 12,
      marginTop: 4,
    },

    rewardVisits: {
      color: primaryColor,
      fontSize: 13,
      fontWeight: '900',
      marginTop: 7,
    },

    rewardActions: {
      alignItems: 'center',
      gap: 8,
    },

    editButton: {
      minHeight: 38,
      paddingHorizontal: 11,
      borderRadius: 11,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    editButtonText: {
      color: primaryColor,
      fontSize: 11,
      fontWeight: '900',
    },

    emptyCard: {
      borderWidth: 1,
      borderColor: '#333333',
      borderRadius: 12,
      padding: 30,
    },

    emptyText: {
      color: '#777777',
      textAlign: 'center',
    },

    modalOverlay: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 18,
      backgroundColor: 'rgba(0,0,0,0.82)',
    },

    modalCard: {
      width: '100%',
      maxWidth: 580,
      maxHeight: '92%',
      borderWidth: 1,
      borderRadius: 22,
      padding: 18,
    },

    modalTitle: {
      color: '#FFFFFF',
      fontSize: 21,
      fontWeight: '900',
      marginBottom: 10,
    },

    modalActions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 16,
      paddingTop: 14,
      borderTopWidth: 1,
    },

    cancelButton: {
      minHeight: 45,
      paddingHorizontal: 20,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#555555',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
    },

    warningBox: {
      marginTop: 10,
      borderWidth: 1,
      borderColor: '#D79B24',
      borderRadius: 8,
      backgroundColor: '#2B2415',
      paddingHorizontal: 12,
      paddingVertical: 10,
    },

    warningText: {
      color: '#FFD36A',
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
    },

    cancelButtonText: {
      color: '#DDDDDD',
      fontWeight: '800',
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
