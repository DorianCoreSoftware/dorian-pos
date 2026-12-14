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
            marginBottom: 14,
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



        unavailableFilter: {

            flexDirection: 'row',

            alignItems: 'center',

            gap: 7,

        },



        unavailableFilterText: {

            color: '#AAAAAA',

            fontSize: 12,

            fontWeight: '700',

        },



        manageGroupsButton: {
            minHeight: 48,
            paddingHorizontal: 15,
            borderRadius: 13,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#454545',
            backgroundColor: '#242424',
        },



        manageGroupsButtonText: {

            color: '#FFFFFF',

            fontSize: 13,

            fontWeight: '800',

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



        filterTabs: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 18,
        },



        filterButton: {
            minHeight: 38,
            paddingHorizontal: 13,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#3B3B3B',
            backgroundColor: '#202020',
        },



        filterButtonActive: {

            borderColor: primaryColor,

            backgroundColor: withAlpha(primaryColor, 0.14),

        },



        filterButtonText: {

            color: '#AAAAAA',

            fontSize: 11,

            fontWeight: '800',

        },



        filterButtonTextActive: {

            color: primaryColor,

        },



        listHeader: {

            flexDirection: 'row',

            alignItems: 'center',

            justifyContent: 'space-between',

            marginBottom: 10,

        },



        listTitle: {
            color: '#FFFFFF',
            fontSize: 19,
            fontWeight: '900',
        },



        modifierCount: {

            color: '#777777',

            fontSize: 12,

        },



        modifierList: {

            flex: 1,

        },



        listContent: {

            flexGrow: 1,

            paddingBottom: 30,

        },



        modifierCard: {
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



        modifierCardInactive: {

            borderColor: '#4A4A4A',
      backgroundColor: '#181818',

        },



        modifierInfo: {

            flex: 1,

            paddingRight: 14,

        },



        modifierTitleRow: {

            flexDirection: 'row',

            alignItems: 'center',

            flexWrap: 'wrap',

            gap: 8,

        },



        modifierName: {
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '900',
        },



        groupBadge: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: '#4A4A4A',
            backgroundColor: '#292929',
        },

        groupBadgeText: {

            color: '#FFFFFF',

            fontSize: 9,

            fontWeight: '900',

        },



        statusBadge: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 999,
            borderWidth: 1,
        },



        statusBadgeActive: {

            borderColor: '#4CAF50',

            backgroundColor: '#2E7D32',

        },



        statusBadgeInactive: {

            borderColor: '#666666',

            backgroundColor: '#292929',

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



        extraPriceText: {
            color: primaryColor,
            fontSize: 12,
            fontWeight: '900',
            marginTop: 7,
        },



        modifierActions: {
            gap: 8,
            minWidth: 108,
        },



        recipeButton: {
            minHeight: 38,
            paddingHorizontal: 12,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#4A4A4A',
            backgroundColor: '#252525',
        },

        recipeButtonText: {
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: '800',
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

            borderColor: '#66BB6A',

            backgroundColor: '#2E7D32',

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
            maxWidth: 600,
            padding: 20,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: '#3A3A3A',
            backgroundColor: '#1B1B1B',
        },



        modalTitle: {

            color: '#FFFFFF',

            fontSize: 20,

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



        readOnlyInput: {

            color: '#888888',

            backgroundColor: '#202020',

        },



        helperText: {

            color: '#777777',

            fontSize: 10,

            marginTop: 5,

        },



        groupsContainer: {

            flexDirection: 'row',

            flexWrap: 'wrap',

            gap: 7,

        },



        groupButton: {
            minHeight: 38,
            paddingHorizontal: 12,
            borderRadius: 11,
            borderWidth: 1,
            borderColor: '#414141',
            backgroundColor: '#262626',
            alignItems: 'center',
            justifyContent: 'center',
        },



        groupButtonSelected: {

            borderColor: primaryColor,

            backgroundColor: withAlpha(primaryColor, 0.14),

        },



        groupButtonText: {

            color: '#AAAAAA',

            fontSize: 11,

            fontWeight: '700',

        },



        groupButtonTextSelected: {

            color: primaryColor,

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

            justifyContent: 'flex-end',

            flexWrap: 'wrap',

            gap: 10,

            marginTop: 20,

        },



        modalButton: {

            minHeight: 42,

            minWidth: 120,

            paddingHorizontal: 14,

            borderRadius: 8,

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



        groupsManagerModal: {
            width: '100%',
            maxWidth: 760,
            maxHeight: '92%',
            padding: 20,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: '#3A3A3A',
            backgroundColor: '#1B1B1B',
        },



        groupsManagerHeader: {

            flexDirection: 'row',

            alignItems: 'flex-start',

            justifyContent: 'space-between',

            gap: 12,

        },



        groupsManagerHeaderText: {

            flex: 1,

        },



        groupsManagerSubtitle: {

            color: '#888888',

            fontSize: 11,

            marginTop: -8,

            marginBottom: 16,

        },



        closeIconButton: {

            width: 34,

            height: 34,

            borderRadius: 8,

            alignItems: 'center',

            justifyContent: 'center',

            borderWidth: 1,

            borderColor: '#444444',

            backgroundColor: '#252525',

        },



        closeIconText: {

            color: '#CCCCCC',

            fontSize: 14,

            fontWeight: '900',

        },



        createGroupButton: {

            alignSelf: 'flex-start',

            minHeight: 40,

            paddingHorizontal: 14,

            borderRadius: 8,

            alignItems: 'center',

            justifyContent: 'center',

            backgroundColor: primaryColor,

            marginBottom: 14,

        },



        createGroupButtonText: {

            color: '#171717',

            fontSize: 12,

            fontWeight: '900',

        },



        groupsList: {

            gap: 8,

        },



        groupManagerCard: {
            padding: 14,
            marginBottom: 9,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: '#303030',
            backgroundColor: '#202020',
        },



        groupManagerCardInactive: {

            borderColor: '#4A4A4A',
      backgroundColor: '#181818',

        },



        groupManagerInfo: {

            flex: 1,

        },



        groupManagerTitleRow: {

            flexDirection: 'row',

            alignItems: 'center',

            flexWrap: 'wrap',

            gap: 8,

        },



        groupManagerName: {

            color: '#FFFFFF',

            fontSize: 14,

            fontWeight: '900',

        },



        groupManagerMeta: {

            color: '#888888',

            fontSize: 10,

            marginTop: 5,

        },



        groupManagerActions: {

            minWidth: 100,

            gap: 6,

        },



        groupsEmptyText: {

            color: '#888888',

            fontSize: 12,

            textAlign: 'center',

            paddingVertical: 20,

        },



        groupEditor: {
            padding: 14,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: '#343434',
            backgroundColor: '#202020',
            marginBottom: 14,
        },



        groupEditorTitle: {

            color: primaryColor,

            fontSize: 15,

            fontWeight: '900',

            marginBottom: 4,

        },



        groupStatusTextContainer: {

            flex: 1,

            paddingRight: 12,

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

