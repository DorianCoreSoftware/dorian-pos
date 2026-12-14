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
    container: {
      flex: 1,
    },

    centerContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },

    loadingText: {
      color: '#CCCCCC',
      fontSize: 14,
      marginTop: 12,
    },

    errorTitle: {
      color: '#FF6B6B',
      fontSize: 18,
      fontWeight: '900',
    },

    errorMessage: {
      color: '#AAAAAA',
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

    toolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 10,
      marginBottom: 18,
      padding: 10,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#2F2F2F',
      backgroundColor: '#191919',
    },

    searchContainer: {
      flex: 1,
      minWidth: 220,
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 13,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#3B3B3B',
      backgroundColor: '#232323',
    },

    searchIcon: {
      fontSize: 15,
      marginRight: 8,
    },

    searchInput: {
      flex: 1,
      color: '#FFFFFF',
      fontSize: 14,
    },

    clearSearchText: {
      color: '#AAAAAA',
      fontSize: 16,
      paddingHorizontal: 8,
    },

    inactiveFilter: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },

    inactiveFilterText: {
      color: '#AAAAAA',
      fontSize: 12,
      fontWeight: '700',
    },

    createButton: {
      minHeight: 48,
      paddingHorizontal: 18,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: primaryColor,
    },

    createButtonText: {
      color: '#171717',
      fontSize: 13,
      fontWeight: '900',
    },

    listHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    },

    listTitle: {
      color: '#FFFFFF',
      fontSize: 19,
      fontWeight: '900',
    },

    productCount: {
      color: '#777777',
      fontSize: 12,
    },

    listContent: {
      paddingBottom: 30,
    },

    productCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 15,
      marginBottom: 10,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#303030',
      backgroundColor: '#1C1C1C',
    },

    productCardInactive: {
      borderColor: '#3D3D3D',
      backgroundColor: '#181818',
    },

    inactiveCardContent: {
      opacity: 0.42,
    },

    inactiveSecondaryAction: {
      opacity: 0.38,
    },

    productInfo: {
      flex: 1,
      minWidth: 0,
      paddingRight: 14,
    },

    productTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      minWidth: 0,
    },

    productName: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '900',
      flexShrink: 1,
    },

    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999,
      borderWidth: 1,
    },

    statusBadgeActive: {
      borderColor: '#4CAF50',
      backgroundColor: '#17331A',
    },

    statusBadgeInactive: {
      borderColor: '#666666',
      backgroundColor: '#292929',
    },

    statusBadgePhone: {
      alignSelf: 'flex-start',
      marginTop: 6,
    },

    statusText: {
      fontSize: 9,
      fontWeight: '900',
    },

    statusTextActive: {
      color: '#FFFFFF',
    },

    statusTextInactive: {
      color: '#AAAAAA',
    },

    categoryText: {
      color: primaryColor,
      fontSize: 10,
      fontWeight: '900',
      marginTop: 5,
    },

    descriptionText: {
      color: '#8D8D8D',
      fontSize: 11,
      lineHeight: 16,
      marginTop: 4,
    },

    productMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      marginTop: 7,
    },

    priceText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '900',
    },

    availableText: {
      color: '#4CAF50',
      fontSize: 11,
      fontWeight: '700',
    },

    unavailableText: {
      color: '#FF8A80',
      fontSize: 11,
      fontWeight: '700',
    },

    productActions: {
      gap: 8,
      width: 108,
      minWidth: 108,
      flexShrink: 0,
    },

    editButton: {
      minHeight: 38,
      paddingHorizontal: 12,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.10),
    },

    editButtonText: {
      color: primaryColor,
      fontSize: 11,
      fontWeight: '800',
    },

    stateButton: {
      minHeight: 38,
      paddingHorizontal: 12,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
    },

    deactivateButton: {
      borderColor: '#633333',
      backgroundColor: '#321919',
    },

    activateButton: {
      borderColor: '#43A047',
      backgroundColor: '#2E7D32',
      opacity: 1,
    },

    stateButtonText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: '800',
    },

    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    emptyIcon: {
      fontSize: 42,
    },

    emptyTitle: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '900',
      marginTop: 8,
    },

    emptyText: {
      color: '#888888',
      fontSize: 12,
      marginTop: 5,
    },

    modalOverlay: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 18,
      backgroundColor: 'rgba(0, 0, 0, 0.82)',
    },

    modalContent: {
      width: '100%',
      maxWidth: 620,
      maxHeight: '94%',
      padding: 20,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: '#3A3A3A',
      backgroundColor: '#1B1B1B',
    },

    modalTitle: {
      color: '#FFFFFF',
      fontSize: 22,
      lineHeight: 27,
      fontWeight: '900',
      marginBottom: 14,
    },

    inputLabel: {
      color: '#CCCCCC',
      fontSize: 12,
      fontWeight: '700',
      marginTop: 10,
      marginBottom: 6,
    },

    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: '#3B3B3B',
      borderRadius: 13,
      paddingHorizontal: 13,
      color: '#FFFFFF',
      backgroundColor: '#242424',
    },

    descriptionInput: {
      minHeight: 74,
      paddingTop: 10,
      textAlignVertical: 'top',
    },

    categoriesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 7,
    },

    categoryButton: {
      minHeight: 38,
      paddingHorizontal: 12,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: '#414141',
      backgroundColor: '#262626',
      alignItems: 'center',
      justifyContent: 'center',
    },

    categoryButtonSelected: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
    },

    categoryButtonText: {
      color: '#AAAAAA',
      fontSize: 11,
      fontWeight: '700',
    },

    categoryButtonTextSelected: {
      color: primaryColor,
    },


    cookingMethodsCard: {
      marginTop: 12,
      padding: 13,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#202020',
    },

    cookingMethodsTitle: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '900',
    },

    cookingMethodsSubtitle: {
      color: '#888888',
      fontSize: 10,
      lineHeight: 15,
      marginTop: 4,
      marginBottom: 8,
    },

    cookingMethodRow: {
      minHeight: 58,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      paddingVertical: 8,
      borderTopWidth: 1,
      borderTopColor: '#303030',
    },

    cookingMethodText: {
      flex: 1,
      minWidth: 0,
    },

    availableRow: {
      marginTop: 14,
      padding: 13,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: '#343434',
      backgroundColor: '#202020',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },

    availableTitle: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    availableSubtitle: {
      color: '#888888',
      fontSize: 10,
      marginTop: 3,
    },

    modalActions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 18,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: '#2E2E2E',
    },

    modalButton: {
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

    cancelButtonText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '700',
    },

    saveButton: {
      backgroundColor: primaryColor,
    },

    saveButtonText: {
      color: '#171717',
      fontSize: 12,
      fontWeight: '900',
    },

    buttonDisabled: {
      opacity: 0.5,
    },

    productThumbnailBox: {
      width: 64,
      height: 64,
      marginRight: 12,
      borderRadius: 9,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#252525',
      borderWidth: 1,
      borderColor: '#343434',
    },

    productThumbnail: {
      width: '100%',
      height: '100%',
    },

    productThumbnailPlaceholder: {
      color: primaryColor,
      fontSize: 18,
      fontWeight: '900',
    },

    imagePickerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      marginBottom: 6,
    },

    imagePreviewBox: {
      width: 110,
      height: 82,
      borderRadius: 10,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#252525',
      borderWidth: 1,
      borderColor: '#444444',
    },

    imagePreview: {
      width: '100%',
      height: '100%',
    },

    imagePreviewPlaceholder: {
      color: primaryColor,
      fontSize: 26,
      fontWeight: '900',
    },

    imagePickerActions: {
      flex: 1,
      gap: 7,
    },

    imagePickerButton: {
      minHeight: 40,
      paddingHorizontal: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.11),
    },

    imagePickerButtonText: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '900',
    },

    imageHint: {
      color: '#888888',
      fontSize: 10,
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
