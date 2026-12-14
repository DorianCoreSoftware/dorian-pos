import { StyleSheet } from 'react-native';

import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from '../../../theme/brandStyles';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    backgroundColor: 'rgba(0,0,0,0.82)',
    },
    card: {
    width: '96%',
    maxWidth: 720,
    maxHeight: '94%',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#3A3A3A',
    backgroundColor: '#1B1B1B',
    overflow: 'hidden',
    },
    pickerCard: {
    width: '94%',
    maxWidth: 600,
    maxHeight: '84%',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3A3A3A',
    backgroundColor: '#1B1B1B',
    padding: 16,
    },
    header: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D2D',
    backgroundColor: '#1E1E1E',
    },
    title: {
      color: '#FFFFFF',
      fontSize: 19,
      fontWeight: '900',
    },
    subtitle: {
      color: '#909090',
      fontSize: 11,
      marginTop: 4,
    },
    loadingBox: {
      minHeight: 260,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
    padding: 18,
    },
    switchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      borderRadius: 9,
      backgroundColor: '#252525',
      marginBottom: 15,
    },
    switchTitle: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '900',
    },
    switchSubtitle: {
      color: '#888888',
      fontSize: 10,
      lineHeight: 14,
      marginTop: 3,
    },
    sectionTitle: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '900',
      marginBottom: 8,
    },
    emptyText: {
      color: '#858585',
      fontSize: 11,
      lineHeight: 16,
      textAlign: 'center',
      paddingVertical: 12,
    },
    lineCard: {
    padding: 13,
    marginBottom: 9,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#343434',
    backgroundColor: '#202020',
    },
    lineTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
    },
    itemName: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '800',
    },
    itemCost: {
      color: '#898989',
      fontSize: 9,
      marginTop: 3,
    },
    quantityInput: {
      width: 105,
      minHeight: 40,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#444444',
      backgroundColor: '#292929',
      color: '#FFFFFF',
      paddingHorizontal: 9,
    },
    unit: {
      width: 40,
      color: primaryColor,
      fontSize: 10,
      fontWeight: '900',
    },
    removeButton: {
      minHeight: 36,
      paddingHorizontal: 9,
      borderRadius: 7,
      borderWidth: 1,
      borderColor: '#6A3535',
      backgroundColor: '#341B1B',
      alignItems: 'center',
      justifyContent: 'center',
    },
    removeText: {
      color: '#FF9999',
      fontSize: 9,
      fontWeight: '900',
    },
    addButton: {
    minHeight: 42,
    paddingHorizontal: 13,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    },
    addButtonText: {
      color: primaryColor,
      fontSize: 11,
      fontWeight: '900',
    },
    costPanel: {
    marginTop: 14,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#343434',
    backgroundColor: '#202020',
    },
    costTitle: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '900',
      marginBottom: 9,
    },
    costRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    metric: {
      minWidth: 120,
      flexGrow: 1,
      padding: 9,
      borderRadius: 8,
      backgroundColor: '#292929',
    },
    metricLabel: {
      color: '#888888',
      fontSize: 9,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    metricValue: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '900',
      marginTop: 4,
    },
    negativeValue: {
      color: '#FF8F8F',
      fontSize: 16,
      fontWeight: '900',
      marginTop: 4,
    },
    costDetail: {
      color: '#8C8C8C',
      fontSize: 10,
      lineHeight: 15,
      marginTop: 8,
    },
    warningText: {
      color: '#F0BA72',
      fontSize: 10,
      lineHeight: 15,
      marginTop: 8,
    },
    footer: {
    flexDirection: 'row',
    gap: 10,
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: '#2D2D2D',
    backgroundColor: '#1E1E1E',
    },
    footerButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    },
    cancelButton: {
      borderWidth: 1,
      borderColor: '#555555',
      backgroundColor: '#292929',
    },
    cancelText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: '800',
    },
    saveButton: {
      backgroundColor: primaryColor,
    },
    saveText: {
      color: '#171717',
      fontSize: 11,
      fontWeight: '900',
    },
    disabled: {
      opacity: 0.5,
    },
    searchInput: {
    minHeight: 48,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#3B3B3B',
    borderRadius: 13,
    color: '#FFFFFF',
    backgroundColor: '#242424',
    },
    pickerItem: {
      padding: 11,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#3B3B3B',
      backgroundColor: '#242424',
      marginBottom: 8,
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
