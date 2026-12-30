import { useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { withAlpha } from '../../theme/brandStyles';

import {
    StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string, onPrimary: string,
) =>
  StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: '#101010',
            padding: 14,
        },

        title: {
            color: '#FFFFFF',
            fontSize: 26,
            lineHeight: 31,
            fontWeight: '900',
        },

        subtitle: {
            color: '#BBBBBB',
            fontSize: 11,
            lineHeight: 17,
            marginTop: 4,
            marginBottom: 18,
        },

        card: {
            backgroundColor: '#1B1B1B',
            borderWidth: 1,
            borderColor: '#303030',
            borderRadius: 18,
            padding: 16,
            marginBottom: 14,
        },

        label: {
            color: '#AAAAAA',
            fontSize: 12,
            fontWeight: '700',
            marginBottom: 7,
        },

        input: {
            minHeight: 50,
            borderWidth: 1,
            borderColor: '#3B3B3B',
            borderRadius: 13,
            backgroundColor: '#242424',
            color: '#FFFFFF',
            paddingHorizontal: 13,
            fontSize: 14,
        },

        primaryButton: {
            marginTop: 12,
            minHeight: 48,
            borderRadius: 13,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: primaryColor,
        },

        primaryButtonDisabled: {
            opacity: 0.5,
        },

        primaryButtonText: {
            color: onPrimary,
            fontSize: 14,
            fontWeight: '900',
        },

        secondaryButton: {
            marginTop: 10,
            minHeight: 46,
            borderRadius: 13,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: primaryColor,
            backgroundColor: '#242424',
        },

        secondaryButtonText: {
            color: primaryColor,
            fontSize: 14,
            fontWeight: '900',
        },

        customerName: {
            color: '#FFFFFF',
            fontSize: 20,
            lineHeight: 25,
            fontWeight: '900',
        },

        visits: {
            color: primaryColor,
            fontSize: 18,
            fontWeight: '900',
            marginTop: 6,
        },

        rewardsTitle: {
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '900',
            marginBottom: 10,
        },

        rewardCard: {
            borderWidth: 1,
            borderColor: '#343434',
            borderRadius: 15,
            padding: 13,
            marginTop: 9,
            backgroundColor: '#202020',
        },

        rewardAvailable: {
            borderColor: primaryColor,
            backgroundColor: withAlpha(primaryColor, 0.13),
        },

        rewardRedeemed: {
            opacity: 0.65,
        },

        rewardName: {
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '900',
        },

        rewardDescription: {
            color: '#AAAAAA',
            fontSize: 12,
            marginTop: 4,
        },

        rewardStatus: {
            color: '#999999',
            fontSize: 12,
            fontWeight: '700',
            marginTop: 7,
        },

        availableText: {
            color: primaryColor,
        },

        redeemedText: {
            color: '#69C779',
        },

        redeemButton: {
            marginTop: 12,
            minHeight: 46,
            paddingHorizontal: 12,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: primaryColor,
        },

        redeemButtonText: {
            color: onPrimary,
            fontSize: 13,
            fontWeight: '900',
        },

        emptyText: {
            color: '#B8B8B8',
            fontSize: 13,
            textAlign: 'center',
        },

        errorText: {
            color: '#FF5252',
            fontSize: 13,
            marginTop: 10,
            fontWeight: '700',
        },

        successText: {
            color: '#69C779',
            fontSize: 13,
            marginTop: 10,
            fontWeight: '700',
        },

        scanButton: {
            minHeight: 50,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: primaryColor,
            backgroundColor: primaryColor,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 9,
        },

        scanButtonIcon: {
            color: onPrimary,
            fontSize: 25,
            fontWeight: '900',
            marginRight: 10,
        },

        scanButtonText: {
            color: onPrimary,
            fontSize: 15,
            fontWeight: '900',
        },

        manualLabel: {
            color: '#B8B8B8',
            fontSize: 11,
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: 8,
        },
    });

export function useScreenStyles() {
  const { theme } = useBusiness();
  return useMemo(() => createStyles(theme.primary, theme.onPrimary), [theme.primary, theme.onPrimary]);
}
