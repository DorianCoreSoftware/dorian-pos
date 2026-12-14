import {
  StyleSheet,
} from 'react-native';

export const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    minHeight: 0,
  },

  container: {
    flex: 1,
    paddingBottom: 28,

  },
  headerCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 820,
  },
});
