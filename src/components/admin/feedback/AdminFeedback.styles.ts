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
      backgroundColor: '#151515',
    },

    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#151515',
    },

    centerText: {
      color: '#AAAAAA',
      fontSize: 12,
      marginTop: 10,
      textAlign: 'center',
    },

    errorTitle: {
      color: '#FF7777',
      fontSize: 16,
      fontWeight: '900',
    },

    reloadButton: {
      marginTop: 14,
      paddingHorizontal: 14,
      minHeight: 40,
      borderRadius: 8,
      backgroundColor: primaryColor,
      alignItems: 'center',
      justifyContent: 'center',
    },

    reloadButtonText: {
      color: '#151515',
      fontSize: 11,
      fontWeight: '900',
    },

    header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
    },

    title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
    },

    subtitle: {
      color: '#888888',
      fontSize: 11,
      marginTop: 3,
    },

    counterBadge: {
    minHeight: 32,
    paddingHorizontal: 11,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    },

    counterBadgeText: {
      color: primaryColor,
      fontSize: 10,
      fontWeight: '900',
    },

    content: {
      padding: 16,
      paddingTop: 6,
      paddingBottom: 40,
    },

    emptyText: {
      color: '#777777',
      textAlign: 'center',
      paddingVertical: 40,
      fontSize: 12,
    },

    card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    marginBottom: 10,
    },

    cardNew: {
      borderColor: withAlpha(primaryColor, 0.53),
      backgroundColor: withAlpha(primaryColor, 0.10),
    },

    cardTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
    },

    cardInfo: {
      flex: 1,
    },

    type: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '900',
    },

    date: {
      color: '#777777',
      fontSize: 10,
      marginTop: 3,
    },

    status: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    },

    statusNew: {
      color: primaryColor,
    },

    statusReviewed: {
      color: '#69A9FF',
    },

    statusResolved: {
      color: '#66D06F',
    },

    message: {
      color: '#DDDDDD',
      fontSize: 13,
      lineHeight: 19,
      marginTop: 12,
    },

    customerBox: {
    marginTop: 10,
    padding: 11,
    borderWidth: 1,
    borderRadius: 13,
    },

    customerText: {
      color: '#999999',
      fontSize: 10,
      lineHeight: 15,
    },

    actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    },

    secondaryButton: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    },

    secondaryButtonText: {
      color: '#DDDDDD',
      fontSize: 10,
      fontWeight: '900',
    },

    primaryButton: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    },

    primaryButtonText: {
      color: '#151515',
      fontSize: 10,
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
