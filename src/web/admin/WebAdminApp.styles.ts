import {
  StyleSheet,
} from 'react-native';

export const styles =
  StyleSheet.create({
    container: {
    flex: 1,
    minHeight: '100%',
    backgroundColor: '#101010',
    },

    centered: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },

    loginContainer: {
    width: '100%',
    maxWidth: 480,
    padding: 20,
    borderWidth: 1,
    borderRadius: 22,
    },

    loadingText: {
      marginTop: 14,
      fontSize: 14,
      fontWeight: '700',
    },

    accessCard: {
    width: '100%',
    maxWidth: 560,
    padding: 22,
    borderWidth: 1,
    borderRadius: 22,
    },

    accessTitle: {
      fontSize: 22,
      fontWeight: '900',
      textAlign: 'center',
    },

    accessText: {
      marginTop: 10,
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
    },

    primaryButton: {
    minHeight: 48,
    paddingHorizontal: 16,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    },

    primaryButtonText: {
      fontSize: 14,
      fontWeight: '900',
    },

    topBar: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    },

    brandBlock: {
      flex: 1,
      minWidth: 0,
    },

    brandName: {
      fontSize: 17,
      fontWeight: '900',
    },

    brandLabel: {
      marginTop: 2,
      fontSize: 11,
      fontWeight: '700',
    },

    userBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },

    userTextBlock: {
      maxWidth: 240,
      alignItems: 'flex-end',
    },

    userName: {
      fontSize: 12,
      fontWeight: '900',
    },

    userRole: {
      marginTop: 2,
      fontSize: 10,
      fontWeight: '700',
    },

    logoutButton: {
    minHeight: 40,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    },

    logoutButtonText: {
      fontSize: 11,
      fontWeight: '900',
    },

    adminContent: {
    flex: 1,
    minHeight: 0,
    padding: 14,
    },
  });
