import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from '../../theme/brandStyles';

import {
  StyleSheet,
} from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
    cartSection: {
      flex: 0.32,
      minWidth: 300,
      maxWidth: 420,
      minHeight: 0,
      backgroundColor: '#171717',
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#292929',
      borderRadius: 20,
    },

    cartHeader: {
      flexShrink: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 18,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#292929',
      backgroundColor: '#1B1B1B',
    },

    cartHeaderInfo: {
      flex: 1,
    },

    cartHeaderTitle: {
      color: '#FFF',
      fontSize: 18,
      fontWeight: '900',
    },

    cartHeaderDelivery: {
      color: primaryColor,
      fontSize: 10,
      fontWeight: '800',
      marginTop: 3,
    },

    cartHeaderActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },

    clearCartText: {
      color: '#FF6B6B',
      fontSize: 12,
      fontWeight: '800',
    },

    collapseButton: {
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      backgroundColor: '#252525',
    },

    collapseButtonText: {
      color: '#BBBBBB',
      fontSize: 12,
      fontWeight: '700',
    },

    /*
     * CARRITO COLAPSADO
     */
    collapsedCart: {
      width: 198,
      minHeight: 80,
      alignSelf: 'stretch',
      paddingHorizontal: 13,
      paddingVertical: 11,
      backgroundColor: '#1A1A1A',
      borderWidth: 1,
      borderColor: '#2E2E2E',
      borderRadius: 18,
      justifyContent: 'space-between',
    },

    collapsedCartLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    collapsedCartIcon: {
      fontSize: 22,
      marginRight: 8,
    },

    collapsedCartTitle: {
      color: '#FFFFFF',
      fontSize: 13,
      fontWeight: '800',
    },

    collapsedCartSubtitle: {
      color: '#888888',
      fontSize: 10,
      marginTop: 2,
    },

    collapsedCartRight: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      marginTop: 8,
    },

    collapsedCartTotal: {
      color: primaryColor,
      fontSize: 16,
      fontWeight: '900',
    },

    collapsedCartArrow: {
      color: '#FFFFFF',
      fontSize: 24,
      fontWeight: '900',
    },

    /*
     * DELIVERY
     */
    deliveryContainer: {
      flexShrink: 0,
      marginHorizontal: 12,
      marginTop: 12,
      marginBottom: 8,
      padding: 13,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: '#363636',
      backgroundColor: '#202020',
    },

    deliveryContainerActive: {
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.10),
    },

    deliveryToggle: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    deliveryToggleDisabled: {
      opacity: 0.45,
    },

    deliveryCheckbox: {
      width: 24,
      height: 24,
      marginRight: 10,
      borderRadius: 5,
      borderWidth: 2,
      borderColor: '#777777',
      backgroundColor:
        'transparent',
      alignItems: 'center',
      justifyContent: 'center',
    },

    deliveryCheckboxActive: {
      borderColor: primaryColor,
      backgroundColor: primaryColor,
    },

    deliveryCheck: {
      color: '#171717',
      fontSize: 16,
      fontWeight: '900',
    },

    deliveryTextContainer: {
      flex: 1,
    },

    deliveryTitle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '700',
    },

    deliverySubtitle: {
      color: '#AAAAAA',
      fontSize: 11,
      marginTop: 2,
    },

    deliveryDetails: {
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: withAlpha(primaryColor, 0.53),
    },

    deliveryCustomer: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
    },

    deliveryDetailText: {
      color: '#DDDDDD',
      fontSize: 12,
      marginTop: 5,
    },

    deliveryReferences: {
      color: '#BBBBBB',
      fontSize: 11,
      marginTop: 5,
      fontStyle: 'italic',
    },

    deliveryActions: {
      marginTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
      gap: 10,
    },

    editDeliveryButton: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 7,
      borderWidth: 1,
      borderColor: primaryColor,
      backgroundColor: withAlpha(primaryColor, 0.11),
    },

    editDeliveryText: {
      color: primaryColor,
      fontSize: 12,
      fontWeight: '700',
    },

    deliveryPrice: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '800',
    },

    /*
     * PRODUCTOS
     */
    cartScroll: {
      flex: 1,
      minHeight: 0,
      paddingHorizontal: 12,
      backgroundColor: '#171717',
    },

    cartScrollContent: {
      paddingTop: 12,
      paddingBottom: 14,
    },

    cartItemCard: {
      backgroundColor: '#202020',
      borderRadius: 15,
      padding: 13,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: '#303030',
    },

    cartItemMain: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    cartItemContent: {
      flex: 1,
      paddingRight: 8,
    },

    cartItemName: {
      color: '#FFF',
      fontSize: 14,
      fontWeight: '900',
    },

    cartItemNotes: {
      color: '#A0A0A0',
      fontSize: 12,
      marginTop: 4,
      fontStyle: 'italic',
    },

    cartItemPrice: {
      color: primaryColor,
      fontSize: 14,
      fontWeight: '900',
      marginTop: 6,
    },

    cartItemControls: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },

    modifiersContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 4,
      marginTop: 5,
      marginBottom: 4,
    },

    modifierBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: '#414141',
      backgroundColor: '#292929',
    },

    modifierText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: '700',
    },

    comboContainer: {
      marginTop: 7,
      paddingLeft: 8,
      borderLeftWidth: 2,
      borderLeftColor: '#555555',
    },

    comboComponent: {
      marginBottom: 7,
    },

    comboProductName: {
      color: '#DDDDDD',
      fontSize: 12,
      fontWeight: '600',
    },

    comboModifiers: {
      paddingLeft: 12,
      marginTop: 2,
    },

    comboModifierText: {
      color: primaryColor,
      fontSize: 11,
      marginTop: 1,
    },

    comboNotes: {
      color: '#FFB3B3',
      fontSize: 11,
      marginTop: 2,
      paddingLeft: 12,
    },

    qtyContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#181818',
      borderRadius: 11,
      borderWidth: 1,
      borderColor: '#363636',
      padding: 2,
    },

    qtyBtn: {
      width: 28,
      height: 28,
      alignItems: 'center',
      justifyContent: 'center',
    },

    qtyBtnText: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

    qtyVal: {
      color: '#FFF',
      paddingHorizontal: 8,
      fontWeight: 'bold',
      fontSize: 14,
    },

    deleteItemBtn: {
      backgroundColor: '#2B1818',
      width: 36,
      height: 36,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#5A2B2B',
    },

    deleteItemIcon: {
      fontSize: 14,
    },

    /*
     * Dejamos estos por compatibilidad,
     * aunque el carrito vacío ya no
     * se renderiza.
     */
    emptyCartContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },

    emptyCartIcon: {
      fontSize: 40,
      marginBottom: 10,
    },

    emptyCartText: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

    emptyCartSubtext: {
      color: '#666',
      fontSize: 12,
      textAlign: 'center',
      marginTop: 6,
    },

    /*
     * FOOTER
     */
    cartFooter: {
      flexShrink: 0,
      padding: 18,
      backgroundColor: '#1B1B1B',
      borderTopWidth: 1,
      borderTopColor: '#2C2C2C',
    },

    totalRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },

    totalLabel: {
      color: '#8F8F8F',
      fontSize: 13,
      fontWeight: '800',
    },

    totalVal: {
      color: primaryColor,
      fontSize: 26,
      fontWeight: '900',
    },

    checkoutBtn: {
      backgroundColor: primaryColor,
      minHeight: 52,
      paddingVertical: 14,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },

    checkoutBtnDisabled: {
      backgroundColor: '#333',
    },

    checkoutBtnText: {
      color: '#111111',
      fontWeight: '900',
      fontSize: 14,
    },

    cartSectionMobile: {
      flex: 1,
      minHeight: 0,
      width: '100%',
      backgroundColor: '#171717',
      overflow: 'hidden',
    },

    cartHeaderMobile: {
      paddingHorizontal: 16,
      paddingVertical: 14,
    },

    cartItemMainMobile: {
      flexDirection: 'column',
      alignItems: 'stretch',
    },

    cartItemControlsMobile: {
      marginTop: 10,
      justifyContent: 'flex-end',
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
