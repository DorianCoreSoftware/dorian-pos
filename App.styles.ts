import {
  DEFAULT_BRAND_PRIMARY,
  withAlpha,
} from './src/theme/brandStyles';

import { StyleSheet } from 'react-native';

const createStyles = (
  primaryColor: string,
) =>
  StyleSheet.create({
  // ==========================================
  // CONTENEDORES GENERALES Y LOADING
  // ==========================================
  mainContainer: {
    flex: 1,
    backgroundColor: '#121212',
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#101010',
    padding: 12,
    gap: 12,
  },
  containerLoading: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#FFF',
    marginTop: 12,
    fontSize: 16,
  },
  menuSection: {
    flex: 1,
    minWidth: 0,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 20,
    backgroundColor: '#151515',
  },

  // ==========================================
  // HEADER Y SECCIÓN DE USUARIO
  // ==========================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    backgroundColor: '#1A1A1A',
  },
  headerBrandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  headerLogo: {
    width: 60,
    height: 60,
  },
  headerLogoLetters: {
    width: 70,
    height: 40,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userName: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },

  // ==========================================
  // TABS / PESTAÑAS
  // ==========================================
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#262626',
    borderRadius: 8,
    padding: 4,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  tabActiveButton: {
    backgroundColor: primaryColor,
  },
  tabText: {
    color: '#AAA',
    fontWeight: '700',
    fontSize: 14,
  },
  tabActiveText: {
    color: '#000',
  },

  // ==========================================
  // VISTA DE COCINA Y TARJETAS DE ÓRDENES
  // ==========================================
  kitchenContainer: {
    flex: 1,
    backgroundColor: '#101010',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  emptyKitchen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#292929',
    backgroundColor: '#171717',
    padding: 28,
  },
  emptyKitchenText: {
    color: '#A5A5A5',
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  orderCard: {
    backgroundColor: '#1B1B1B',
    width: 326,
    borderRadius: 20,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#303030',
    justifyContent: 'space-between',
    height: '95%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D2D',
    paddingBottom: 11,
    marginBottom: 7,
  },
  orderId: {
    flex: 1,
    color: primaryColor,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '900',
  },
  orderTotal: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'right',
  },

  orderPaidText: {
    color: '#81C784',
    fontSize: 12,
    fontWeight: '900',
  },
  timeText: {
    color: '#777777',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 10,
  },
  itemsContainer: {
    marginTop: 2,
    marginBottom: 12,
    gap: 8,
  },
  itemRow: {
    backgroundColor: '#222222',
    padding: 11,
    borderRadius: 14,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#303030',
  },
  itemText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '800',
  },
  notesText: {
    color: primaryColor,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
    fontWeight: '700',
  },

  // ==========================================
  // BOTONES DE ACCIÓN (ENTREGAR, EDITAR, CANCELAR)
  // ==========================================
  actionBlock: {
    flexShrink: 0,
    gap: 8,
    paddingTop: 11,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#2D2D2D',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
    flexShrink: 0,
  },

  advancePaymentLink: {
    minHeight: 38,
    alignSelf: 'stretch',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    backgroundColor: '#242424',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  advancePaymentLinkText: {
    color: '#CFCFCF',
    fontWeight: '800',
    textAlign: 'center',
  },
  secondaryActionsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 7,
    flexShrink: 0,
  },
  logoutButton: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#444',
  },
  logoutText: {
    color: '#FF5252',
    fontWeight: 'bold',
    fontSize: 12,
  },
  editOrderButton: {
    flex: 1,
    minWidth: 0,
    minHeight: 42,
    backgroundColor: '#242424',
    paddingHorizontal: 9,
    paddingVertical: 9,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  editOrderButtonText: {
    color: '#D7D7D7',
    fontWeight: '900',
    fontSize: 12,
    textAlign: 'center',
  },
  deliverButton: {
    flex: 1,
    backgroundColor: primaryColor,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: primaryColor,
  },
  deliverButtonText: {
    color: '#111111',
    fontWeight: '900',
    fontSize: 14,
    textAlign: 'center',
  },
  primaryStatusButton: {
    flex: 0,
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    alignSelf: 'stretch',
    width: '100%',
    minHeight: 52,
    paddingVertical: 0,
    justifyContent: 'center',
    marginBottom: 1,
  },
  cancelOrderButton: {
    flex: 1,
    minWidth: 0,
    minHeight: 42,
    backgroundColor: '#271B1B',
    paddingHorizontal: 9,
    paddingVertical: 9,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#563030',
  },
  cancelOrderButtonText: {
    color: '#E18B8B',
    fontWeight: '800',
    fontSize: 12,
    textAlign: 'center',
  },

  productSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#353535',
    backgroundColor: '#202020',
  },

  productSearchIcon: {
    width: 28,
    color: '#A6A6A6',
    fontSize: 18,
    marginRight: 8,
    textAlign: 'center',
  },

  productSearchInput: {
    flex: 1,
    height: 54,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    paddingVertical: 0,
  },

  productSearchClear: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#414141',
    backgroundColor: '#2A2A2A',
  },

  productSearchClearText: {
    color: '#C9C9C9',
    fontSize: 13,
    fontWeight: '900',
  },

  phoneContainer: {
    flex: 1,
    backgroundColor: '#101010',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 82,
  },

  phoneMenuSection: {
    flex: 1,
    minWidth: 0,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#292929',
    borderRadius: 18,
    backgroundColor: '#151515',
  },

  mobileCartBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: primaryColor,
    backgroundColor: primaryColor,
    elevation: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
  },

  mobileCartBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  mobileCartIcon: {
    fontSize: 22,
    marginRight: 10,
  },

  mobileCartTitle: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '900',
  },

  mobileCartSubtitle: {
    color: withAlpha('#111111', 0.68),
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },

  mobileCartBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  mobileCartTotal: {
    color: '#111111',
    fontSize: 19,
    fontWeight: '900',
  },

  mobileCartArrow: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '900',
    marginLeft: 10,
  },

  mobileCartModal: {
    flex: 1,
    backgroundColor: '#101010',
    paddingTop: 0,
  },

  mobileCartContent: {
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
  },

  mobileCartModalHeader: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#2C2C2C',
    backgroundColor: '#191919',
  },

  mobileCartModalTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },

  mobileCartModalSubtitle: {
    color: '#858585',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 3,
  },

  mobileCartCloseButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#3C3C3C',
    backgroundColor: '#252525',
  },

  mobileCartCloseText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },

  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerPhone: {
    flexDirection: 'column',
    alignItems: 'stretch',
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },

  headerTopRowPhone: {
    width: '100%',
  },

  headerLogoPhone: {
    width: 42,
    height: 42,
  },

  headerLogoLettersPhone: {
    width: 58,
    height: 32,
  },

  userContainerPhone: {
    flexShrink: 1,
    gap: 8,
  },

  userNamePhone: {
    maxWidth: 120,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  tabContainerPhone: {
    width: '100%',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 4,
    padding: 4,
  },

  tabButtonPhone: {
    paddingVertical: 7,
    paddingHorizontal: 10,
  },

  tabTextPhone: {
    fontSize: 11,
  },

  printerTestButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#555555',
    alignItems: 'center',
    justifyContent: 'center',
  },

  printerTestButtonPhone: {
    minWidth: 42,
    paddingHorizontal: 8,
  },

  printerTestText: {
    color: primaryColor,
    fontSize: 12,
    fontWeight: '700',
  },

  editingOrderBadge: {
    alignSelf:
      'flex-start',

    marginTop:
      8,

    marginHorizontal:
      16,

    paddingHorizontal:
      12,

    paddingVertical:
      6,

    borderRadius:
      8,

    borderWidth:
      1,

    borderColor:
      primaryColor,

    backgroundColor:
      withAlpha(primaryColor, 0.12),
  },

  editingOrderBadgeText: {
    color:
      primaryColor,

    fontSize:
      12,

    fontWeight:
      '800',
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


