import React, {
  useMemo,
} from 'react';

import { Text } from '../../context/AppZoom';
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  createDorianUiPalette,
  dorianUi,
} from '../../theme/dorianUi';

export type DorianButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger';

export type DorianButtonSize =
  | 'sm'
  | 'md'
  | 'lg';

interface DorianButtonProps
  extends Omit<
    PressableProps,
    'style'
  > {
  title: string;
  variant?: DorianButtonVariant;
  size?: DorianButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export function DorianButton({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  textStyle,
  ...pressableProps
}: DorianButtonProps) {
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

  const isDisabled =
    Boolean(
      disabled ||
      loading,
    );

  const backgroundColor =
    variant ===
    'primary'
      ? palette.primary
      : variant ===
          'danger'
        ? palette.dangerSoft
        : variant ===
            'secondary'
          ? palette.surfaceInteractive
          : 'transparent';

  const borderColor =
    variant ===
    'primary'
      ? palette.primary
      : variant ===
          'danger'
        ? palette.danger
        : variant ===
            'secondary'
          ? palette.borderStrong
          : palette.border;

  const color =
    variant ===
    'primary'
      ? palette.onPrimary
      : variant ===
          'danger'
        ? palette.danger
        : palette.text;

  const minHeight =
    size ===
    'sm'
      ? dorianUi.controlHeight.sm
      : size ===
          'lg'
        ? dorianUi.controlHeight.lg
        : dorianUi.controlHeight.md;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={
        isDisabled
      }
      style={({
        pressed,
      }) => [
        styles.base,

        {
          minHeight,
          backgroundColor,
          borderColor,
          opacity:
            isDisabled
              ? 0.5
              : pressed
                ? 0.78
                : 1,
        },

        fullWidth
          ? styles.fullWidth
          : null,

        style,
      ]}
      {...pressableProps}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={
            color
          }
        />
      ) : (
        <Text
          numberOfLines={
            1
          }
          style={[
            styles.text,

            {
              color,
            },

            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles =
  StyleSheet.create({
    base: {
      flexDirection:
        'row',

      alignItems:
        'center',

      justifyContent:
        'center',

      paddingHorizontal:
        dorianUi.spacing.lg,

      borderRadius:
        dorianUi.radius.md,

      borderWidth:
        1,
    },

    fullWidth: {
      width:
        '100%',
    },

    text: {
      fontSize:
        13,

      fontWeight:
        '900',

      letterSpacing:
        0.1,
    },
  });
