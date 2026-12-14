import {
  BusinessTheme,
} from './businessTheme';

import {
  withAlpha,
} from './brandStyles';

export const dorianUi = {
  radius: {
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    pill: 999,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  controlHeight: {
    sm: 38,
    md: 46,
    lg: 52,
  },

  typography: {
    eyebrow: 11,
    caption: 12,
    body: 14,
    bodyLarge: 15,
    title: 18,
    sectionTitle: 22,
    pageTitle: 30,
  },
} as const;

export interface DorianUiPalette {
  background: string;
  surface: string;
  surfaceRaised: string;
  surfaceInteractive: string;
  surfaceSelected: string;

  text: string;
  textMuted: string;
  textSoft: string;

  border: string;
  borderStrong: string;

  primary: string;
  primarySoft: string;
  primaryFaint: string;
  onPrimary: string;

  success: string;
  successSoft: string;

  warning: string;
  warningSoft: string;

  danger: string;
  dangerSoft: string;

  overlay: string;
}

export function createDorianUiPalette(
  theme: BusinessTheme,
): DorianUiPalette {
  return {
    background:
      theme.background,

    surface:
      theme.surface,

    surfaceRaised:
      '#242424',

    surfaceInteractive:
      '#292929',

    surfaceSelected:
      withAlpha(
        theme.primary,
        0.12,
      ),

    text:
      theme.text,

    textMuted:
      theme.textMuted,

    textSoft:
      '#7F7F7F',

    border:
      theme.border,

    borderStrong:
      '#515151',

    primary:
      theme.primary,

    primarySoft:
      withAlpha(
        theme.primary,
        0.18,
      ),

    primaryFaint:
      withAlpha(
        theme.primary,
        0.08,
      ),

    onPrimary:
      theme.onPrimary,

    success:
      theme.success,

    successSoft:
      withAlpha(
        theme.success,
        0.16,
      ),

    warning:
      theme.warning,

    warningSoft:
      withAlpha(
        theme.warning,
        0.16,
      ),

    danger:
      theme.danger,

    dangerSoft:
      withAlpha(
        theme.danger,
        0.14,
      ),

    overlay:
      'rgba(0, 0, 0, 0.72)',
  };
}
