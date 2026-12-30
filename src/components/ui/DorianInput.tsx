import React, {
  ReactNode,
  useMemo,
  useState,
} from 'react';

import { Text, TextInput } from '../../context/AppZoom';
import {
  StyleProp,
  StyleSheet,
  TextInputProps,
  TextStyle,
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

interface DorianInputProps
  extends TextInputProps {
  label?: string;
  helperText?: string;
  error?: string | null;
  leading?: ReactNode;
  trailing?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export function DorianInput({
  label,
  helperText,
  error,
  leading,
  trailing,
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  editable = true,
  ...inputProps
}: DorianInputProps) {
  const [
    focused,
    setFocused,
  ] =
    useState(false);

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

  const borderColor =
    error
      ? palette.danger
      : focused
        ? palette.primary
        : palette.border;

  return (
    <View
      style={[
        styles.wrapper,
        containerStyle,
      ]}
    >
      {label ? (
        <Text
          style={[
            styles.label,

            {
              color:
                error
                  ? palette.danger
                  : palette.textMuted,
            },
          ]}
        >
          {label}
        </Text>
      ) : null}

      <View
        style={[
          styles.control,

          {
            borderColor,

            backgroundColor:
              editable
                ? palette.surfaceInteractive
                : palette.surface,
          },
        ]}
      >
        {leading ? (
          <View
            style={
              styles.slot
            }
          >
            {leading}
          </View>
        ) : null}

        <TextInput
          {...inputProps}
          editable={
            editable
          }
          placeholderTextColor={
            palette.textSoft
          }
          style={[
            styles.input,

            {
              color:
                palette.text,
            },

            inputStyle,
          ]}
          onFocus={(
            event,
          ) => {
            setFocused(
              true,
            );

            onFocus?.(
              event,
            );
          }}
          onBlur={(
            event,
          ) => {
            setFocused(
              false,
            );

            onBlur?.(
              event,
            );
          }}
        />

        {trailing ? (
          <View
            style={
              styles.slot
            }
          >
            {trailing}
          </View>
        ) : null}
      </View>

      {error ||
      helperText ? (
        <Text
          style={[
            styles.helper,

            {
              color:
                error
                  ? palette.danger
                  : palette.textSoft,
            },
          ]}
        >
          {error ??
            helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles =
  StyleSheet.create({
    wrapper: {
      width:
        '100%',
    },

    label: {
      marginBottom:
        7,

      fontSize:
        11,

      fontWeight:
        '800',
    },

    control: {
      minHeight:
        dorianUi.controlHeight.lg,

      flexDirection:
        'row',

      alignItems:
        'center',

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.md,

      paddingHorizontal:
        dorianUi.spacing.md,
    },

    input: {
      flex:
        1,

      minHeight:
        dorianUi.controlHeight.lg -
        2,

      paddingHorizontal:
        dorianUi.spacing.sm,

      fontSize:
        14,

      fontWeight:
        '600',
    },

    slot: {
      alignItems:
        'center',

      justifyContent:
        'center',
    },

    helper: {
      marginTop:
        6,

      paddingHorizontal:
        2,

      fontSize:
        10,

      lineHeight:
        14,
    },
  });
