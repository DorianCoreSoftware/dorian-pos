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

    content: {
      paddingBottom: 24,
    },

    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    loadingText: {
      color: '#999999',
      marginTop: 12,
      fontSize: 13,
    },

    card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    },

    title: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '900',
    },

    subtitle: {
      color: '#999999',
      fontSize: 13,
      marginTop: 5,
      marginBottom: 22,
    },

    label: {
      color: '#DDDDDD',
      fontSize: 12,
      fontWeight: '800',
      marginBottom: 7,
      marginTop: 14,
    },

    input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    },

    readOnlyField: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 13,
    justifyContent: 'center',
    },

    readOnlyText: {
      color: '#BBBBBB',
      fontSize: 14,
      fontWeight: '700',
    },

    addressRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },

    addressInput: {
      flex: 1,
    },

    searchButton: {
    minHeight: 46,
    paddingHorizontal: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    },

    searchButtonText: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '800',
    },

    devicesContainer: {
      marginTop: 16,
      padding: 12,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#353535',
      backgroundColor: '#171717',
    },

    devicesTitle: {
      color: '#AAAAAA',
      fontSize: 11,
      fontWeight: '800',
      marginBottom: 8,
    },

    deviceRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 8,
    },

    deviceRowSelected: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.14),
    },

    deviceInfo: {
      flex: 1,
    },

    deviceName: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
    },

    deviceAddress: {
      color: '#888888',
      fontSize: 11,
      marginTop: 3,
    },

    selectedText: {
      color: primaryColor,
      fontSize: 20,
      fontWeight: '900',
      marginLeft: 12,
    },

    actions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: 10,
      marginTop: 24,
    },

    testButton: {
    minHeight: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    },

    testButtonText: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    saveButton: {
    minHeight: 44,
    paddingHorizontal: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    },

    saveButtonText: {
      color: '#111111',
      fontSize: 13,
      fontWeight: '900',
    },

    buttonDisabled: {
      opacity: 0.5,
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
