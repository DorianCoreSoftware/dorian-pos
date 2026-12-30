import React, {
  ReactNode,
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

interface DorianSectionProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function DorianSection({
  title,
  subtitle,
  eyebrow,
  action,
  children,
  style,
}: DorianSectionProps) {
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
        styles.section,
        style,
      ]}
    >
      <View
        style={
          styles.header
        }
      >
        <View
          style={
            styles.headerText
          }
        >
          {eyebrow ? (
            <Text
              style={[
                styles.eyebrow,

                {
                  color:
                    palette.primary,
                },
              ]}
            >
              {eyebrow}
            </Text>
          ) : null}

          <Text
            style={[
              styles.title,

              {
                color:
                  palette.text,
              },
            ]}
          >
            {title}
          </Text>

          {subtitle ? (
            <Text
              style={[
                styles.subtitle,

                {
                  color:
                    palette.textMuted,
                },
              ]}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        {action ? (
          <View>
            {action}
          </View>
        ) : null}
      </View>

      <View
        style={
          styles.content
        }
      >
        {children}
      </View>
    </View>
  );
}

const styles =
  StyleSheet.create({
    section: {
      width:
        '100%',
    },

    header: {
      flexDirection:
        'row',

      alignItems:
        'flex-start',

      justifyContent:
        'space-between',

      gap:
        dorianUi.spacing.md,

      marginBottom:
        dorianUi.spacing.lg,
    },

    headerText: {
      flex:
        1,
    },

    eyebrow: {
      marginBottom:
        5,

      fontSize:
        dorianUi.typography.eyebrow,

      fontWeight:
        '900',

      letterSpacing:
        0.9,

      textTransform:
        'uppercase',
    },

    title: {
      fontSize:
        dorianUi.typography.sectionTitle,

      lineHeight:
        27,

      fontWeight:
        '900',
    },

    subtitle: {
      marginTop:
        5,

      fontSize:
        dorianUi.typography.caption,

      lineHeight:
        17,
    },

    content: {
      width:
        '100%',
    },
  });
