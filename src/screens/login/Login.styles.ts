import {
  StyleSheet,
} from 'react-native';

export const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      overflow: 'hidden',
    },

    ambientGlow: {
      position: 'absolute',
      width: 430,
      height: 430,
      borderRadius: 215,
      opacity: 0.075,
      top: -170,
      right: -110,
      transform: [
        {
          rotate: '18deg',
        },
      ],
    },

    scroll: {
      flex: 1,
    },

    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
      paddingVertical: 36,
    },

    scrollContentCompact: {
      justifyContent: 'center',
      paddingHorizontal: 14,
      paddingVertical: 18,
    },

    card: {
      width: '100%',
      maxWidth: 470,
      borderRadius: 24,
      paddingHorizontal: 34,
      paddingTop: 32,
      paddingBottom: 24,
      borderWidth: 1,
      shadowOffset: {
        width: 0,
        height: 16,
      },
      shadowOpacity: 0.22,
      shadowRadius: 34,
      elevation: 12,
    },

    cardCompact: {
      maxWidth: 440,
      borderRadius: 20,
      paddingHorizontal: 20,
      paddingTop: 22,
      paddingBottom: 18,
    },

    brandArea: {
      alignItems: 'center',
      marginBottom: 28,
    },

    brandAreaCompact: {
      marginBottom: 22,
    },

    logoImage: {
      width: 210,
      height: 92,
      marginBottom: 20,
    },

    logoImageCompact: {
      width: 180,
      height: 74,
      marginBottom: 14,
    },

    fallbackBrand: {
      fontSize: 30,
      fontWeight: '900',
      letterSpacing: -0.8,
      marginBottom: 18,
      textAlign: 'center',
    },

    title: {
      fontSize: 25,
      lineHeight: 31,
      fontWeight: '900',
      letterSpacing: -0.5,
      textAlign: 'center',
    },

    subtitle: {
      maxWidth: 330,
      fontSize: 14,
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 7,
    },

    form: {
      width: '100%',
      gap: 15,
    },

    label: {
      fontSize: 12,
      fontWeight: '800',
      marginBottom: 7,
      letterSpacing: 0.15,
    },

    input: {
      width: '100%',
      minHeight: 55,
      borderRadius: 13,
      paddingHorizontal: 15,
      fontSize: 15,
      borderWidth: 1.5,
    },

    passwordField: {
      width: '100%',
      minHeight: 55,
      borderRadius: 13,
      borderWidth: 1.5,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
    },

    passwordInput: {
      flex: 1,
      minWidth: 0,
      minHeight: 53,
      paddingLeft: 15,
      paddingRight: 8,
      fontSize: 15,
    },

    eyeButton: {
      width: 48,
      minHeight: 53,
      alignItems: 'center',
      justifyContent: 'center',
    },

    eyeIconWrap: {
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },

    eyeIcon: {
      fontSize: 21,
      lineHeight: 26,
      textAlign: 'center',
    },

    eyeSlash: {
      position: 'absolute',
      width: 24,
      height: 2.2,
      borderRadius: 2,
      transform: [
        { rotate: '-42deg' },
      ],
    },

    recoveryRow: {
      minHeight: 28,
      alignItems: 'flex-end',
      justifyContent: 'center',
      marginTop: -4,
    },

    recoveryButton: {
      paddingVertical: 4,
      paddingLeft: 12,
    },

    recoveryText: {
      fontSize: 12,
      fontWeight: '800',
    },

    errorBox: {
      width: '100%',
      borderWidth: 1,
      borderRadius: 11,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: 'rgba(160, 50, 50, 0.08)',
    },

    errorText: {
      fontSize: 12,
      lineHeight: 17,
      fontWeight: '700',
    },

    button: {
      width: '100%',
      minHeight: 55,
      borderRadius: 13,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 2,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.18,
      shadowRadius: 14,
      elevation: 4,
    },

    buttonDisabled: {
      opacity: 0.48,
      shadowOpacity: 0,
      elevation: 0,
    },

    buttonText: {
      fontSize: 16,
      fontWeight: '900',
      letterSpacing: 0.1,
    },

    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      marginTop: 24,
      paddingTop: 18,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: 'rgba(128, 128, 128, 0.25)',
    },

    statusDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      opacity: 0.9,
    },

    footerText: {
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 0.25,
    },
  });
