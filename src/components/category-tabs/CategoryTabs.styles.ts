import { DEFAULT_BRAND_PRIMARY, withAlpha } from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      minHeight: 62,
      justifyContent: 'center',
      borderBottomWidth: 1,
      borderBottomColor: '#242424',
    },

    containerPhone: {
      minHeight: 56,
    },

    categoriesBar: {
      paddingHorizontal: 16,
      paddingTop: 7,
      paddingBottom: 11,
      alignItems: 'center',
      gap: 8,
    },

    categoriesBarPhone: {
      paddingHorizontal: 12,
      paddingTop: 6,
      paddingBottom: 9,
      gap: 7,
    },

    categoryButton: {
      minHeight: 42,
      paddingHorizontal: 16,
      paddingVertical: 9,
      borderRadius: 13,
      backgroundColor: '#1B1B1B',
      borderWidth: 1,
      borderColor: '#303030',
      justifyContent: 'center',
    },

    categoryButtonPhone: {
      minHeight: 39,
      paddingHorizontal: 13,
      paddingVertical: 8,
      borderRadius: 12,
    },

    categoryButtonActive: {
      backgroundColor: withAlpha(primaryColor, 0.10),
      borderColor: primaryColor,
    },

    categoryButtonText: {
      color: '#909090',
      fontWeight: '800',
      fontSize: 13,
    },

    categoryButtonTextPhone: {
      fontSize: 12,
    },

    categoryButtonTextActive: {
      color: primaryColor,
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
