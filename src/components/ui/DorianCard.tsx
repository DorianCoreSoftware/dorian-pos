import React, {
  ReactNode,
  useMemo,
} from 'react';

import {
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  createDorianUiPalette,
  dorianUi,
} from '../../theme/dorianUi';

export type DorianCardTone =
  | 'default'
  | 'raised'
  | 'selected';

interface DorianCardProps {
  children: ReactNode;
  tone?: DorianCardTone;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function DorianCard({
  children,
  tone = 'default',
  padded = true,
  style,
}: DorianCardProps) {
  const {
    theme,
  } = useBusiness();

  const palette =
    useMemo(
      () =>
        createDorianUiPalette(
          theme,
        ),
      [
        theme,
      ],
    );

  return (
    <View
      style={[
        styles.base,

        {
          borderColor:
            tone ===
            'selected'
              ? palette.primary
              : palette.border,

          backgroundColor:
            tone ===
            'raised'
              ? palette.surfaceRaised
              : tone ===
                  'selected'
                ? palette.surfaceSelected
                : palette.surface,
        },

        padded
          ? styles.padded
          : null,

        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles =
  StyleSheet.create({
    base: {
      width:
        '100%',

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.lg,

      overflow:
        'hidden',
    },

    padded: {
      padding:
        dorianUi.spacing.lg,
    },
  });
