import { DEFAULT_BRAND_PRIMARY } from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000000',
    },

    camera: {
      ...StyleSheet.absoluteFillObject,
    },

    centerContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 28,
      backgroundColor: '#101010',
    },

    permissionTitle: {
      color: '#FFFFFF',
      fontSize: 24,
      lineHeight: 29,
      fontWeight: '900',
      textAlign: 'center',
      marginBottom: 10,
    },

    permissionText: {
      color: '#BBBBBB',
      fontSize: 15,
      textAlign: 'center',
      lineHeight: 21,
      marginTop: 12,
    },

    permissionButton: {
      backgroundColor: primaryColor,
      paddingHorizontal: 22,
      minHeight: 50,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 22,
    },

    permissionButtonText: {
      color: '#111111',
      fontWeight: '900',
      fontSize: 15,
    },

    cancelButton: {
      marginTop: 15,
      padding: 12,
    },

    cancelButtonText: {
      color: '#AAAAAA',
      fontWeight: '700',
    },

    overlay: {
      ...StyleSheet.absoluteFillObject,
    },

    topOverlay: {
      flex: 1,
      backgroundColor:
        'rgba(0,0,0,0.65)',
    },

    middleRow: {
      height: 248,
      flexDirection: 'row',
    },

    sideOverlay: {
      flex: 1,
      backgroundColor:
        'rgba(0,0,0,0.65)',
    },

    scanArea: {
      width: 248,
      height: 248,
      position: 'relative',
    },

    bottomOverlay: {
      flex: 1.3,
      alignItems: 'center',
      paddingTop: 26,
      backgroundColor: 'rgba(0,0,0,0.68)',
    },

    instructions: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '800',
      textAlign: 'center',
      paddingHorizontal: 30,
    },

    corner: {
      position: 'absolute',
      width: 40,
      height: 40,
      borderColor: primaryColor,
    },

    topLeft: {
      top: 0,
      left: 0,
      borderTopWidth: 5,
      borderLeftWidth: 5,
      borderTopLeftRadius: 8,
    },

    topRight: {
      top: 0,
      right: 0,
      borderTopWidth: 5,
      borderRightWidth: 5,
      borderTopRightRadius: 8,
    },

    bottomLeft: {
      bottom: 0,
      left: 0,
      borderBottomWidth: 5,
      borderLeftWidth: 5,
      borderBottomLeftRadius: 8,
    },

    bottomRight: {
      bottom: 0,
      right: 0,
      borderBottomWidth: 5,
      borderRightWidth: 5,
      borderBottomRightRadius: 8,
    },

    closeButton: {
      position: 'absolute',
      top: 42,
      right: 20,
      width: 46,
      height: 46,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.18)',
      backgroundColor: 'rgba(20,20,20,0.82)',
    },

    closeButtonText: {
      color: '#FFFFFF',
      fontSize: 22,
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
