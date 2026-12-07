import { DEFAULT_BRAND_PRIMARY, withAlpha } from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      minHeight: 66,
      justifyContent: 'center',
    },

    containerPhone: {
      minHeight: 58,
    },

    categoriesBar: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      alignItems: 'center',
      gap: 9,
    },

    categoriesBarPhone: {
      paddingHorizontal: 12,
      paddingVertical: 7,
      gap: 7,
    },

    categoryButton: {
      minHeight: 44,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 14,
      backgroundColor: '#1B1B1B',
      borderWidth: 1,
      borderColor: '#343434',
      justifyContent: 'center',
    },

    categoryButtonPhone: {
      minHeight: 40,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 13,
    },

    categoryButtonActive: {
      backgroundColor: withAlpha(primaryColor, 0.13),
      borderColor: primaryColor,
    },

    categoryButtonText: {
      color: '#A0A0A0',
      fontWeight: '800',
      fontSize: 14,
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
