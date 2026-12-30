import React, {
  useMemo,
} from 'react';

import { Text } from '../../context/AppZoom';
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

export type DorianBadgeTone =
  | 'neutral'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger';

interface DorianBadgeProps {
  text: string;
  tone?: DorianBadgeTone;
  style?: StyleProp<ViewStyle>;
}

export function DorianBadge({
  text,
  tone = 'neutral',
  style,
}: DorianBadgeProps) {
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

  const backgroundColor =
    tone ===
    'brand'
      ? palette.primarySoft
      : tone ===
          'success'
        ? palette.successSoft
        : tone ===
            'warning'
          ? palette.warningSoft
          : tone ===
              'danger'
            ? palette.dangerSoft
            : palette.surfaceInteractive;

  const borderColor =
    tone ===
    'brand'
      ? palette.primary
      : tone ===
          'success'
        ? palette.success
        : tone ===
            'warning'
          ? palette.warning
          : tone ===
              'danger'
            ? palette.danger
            : palette.borderStrong;

  const textColor =
    tone ===
    'neutral'
      ? palette.textMuted
      : palette.text;

  return (
    <View
      style={[
        styles.badge,

        {
          backgroundColor,
          borderColor,
        },

        style,
      ]}
    >
      <Text
        numberOfLines={
          1
        }
        style={[
          styles.text,

          {
            color:
              textColor,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles =
  StyleSheet.create({
    badge: {
      alignSelf:
        'flex-start',

      minHeight:
        26,

      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'center',

      paddingHorizontal:
        9,

      borderRadius:
        dorianUi.radius.pill,

      borderWidth:
        1,
    },

    text: {
      fontSize:
        9,

      fontWeight:
        '900',

      letterSpacing:
        0.25,
    },
  });
