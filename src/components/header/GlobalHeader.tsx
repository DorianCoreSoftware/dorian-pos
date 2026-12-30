import {ZoomControl} from './ZoomControl';
import React, {
  useMemo,
  useState,
} from 'react';

import { Text } from '../../context/AppZoom';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  canAccessAdminPanel,
  canAccessDriverOrders,
  canManageCash,
  canManageCatalog,
} from '../../Utils/permissions';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  runtimeBranding,
} from '../../generated/runtimeClientBranding';

import {
  createDorianUiPalette,
  dorianUi,
} from '../../theme/dorianUi';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

export type MainTab =
  | 'pos'
  | 'driver'
  | 'attendance'
  | 'kitchen'
  | 'sales'
  | 'loyalty'
  | 'cash'
  | 'events'
  | 'ai-inbox'
  | 'feedback'
  | 'admin';

interface HeaderProps {
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  editingOrderId: string | null;
  pendingOrdersCount: number;
  newEventRequestsCount: number;
  driverOrdersCount: number;
  aiHandoffPendingCount: number;
  feedbackPendingCount: number;
  user: any;
  logout: () => void;
}

interface NavigationItem {
  tab: MainTab;
  label: string;
  icon: string;
  badge?: number;
}

function roleLabel(
  role:
    | string
    | null
    | undefined,
): string {
  if (role === 'admin') {
    return 'Administrador';
  }

  if (role === 'accountant') {
    return 'Contador';
  }

  if (role === 'operator') {
    return 'Operador';
  }

  if (role === 'driver') {
    return 'Repartidor';
  }

  if (role === 'seller') {
    return 'Vendedor';
  }

  return role || 'Usuario';
}

function moduleDescription(
  tab: MainTab,
): string {
  if (tab === 'pos') {
    return 'Punto de venta';
  }

  if (tab === 'kitchen') {
    return 'Operación';
  }

  if (tab === 'sales') {
    return 'Rendimiento';
  }

  if (tab === 'loyalty') {
    return 'Clientes';
  }

  if (tab === 'cash') {
    return 'Finanzas';
  }

  if (tab === 'events') {
    return 'Solicitudes';
  }

  if (tab === 'driver') {
    return 'Entregas';
  }

  if (tab === 'attendance') {
    return 'Equipo';
  }

  if (tab === 'ai-inbox') {
    return 'Asistente IA';
  }

  if (tab === 'feedback') {
    return 'Experiencia';
  }

  return 'Configuración';
}

export function GlobalHeader({
  activeTab,
  setActiveTab,
  pendingOrdersCount,
  newEventRequestsCount,
  driverOrdersCount,
  aiHandoffPendingCount,
  feedbackPendingCount,
  user,
  logout,
}: HeaderProps) {
  const [
    drawerOpen,
    setDrawerOpen,
  ] =
    useState(false);

  const insets =
    useSafeAreaInsets();

  const {
    height:
      windowHeight,
    width:
      windowWidth,
  } =
    useWindowDimensions();

  const {
    business,
    theme,
  } =
    useBusiness();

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

  const compactHeader =
    windowWidth < 520;

  const logoUrl =
    business?.identity.logoUrl?.trim() ||
    null;

  const logoSource =
    logoUrl
      ? {
          uri:
            logoUrl,
        }
      : runtimeBranding
          .headerLogoSource;

  const businessName =
    business?.identity.shortName ??
    business?.identity.businessName ??
    'Dorian POS';

  const items =
    useMemo<
      NavigationItem[]
    >(() => {
      if (
        user?.role ===
        'accountant'
      ) {
        return [
          {
            tab:
              'attendance',
            label:
              'Asistencia',
            icon:
              '◷',
          },
          {
            tab:
              'admin',
            label:
              'Nómina',
            icon:
              '$',
          },
        ];
      }

      if (
        user?.role ===
        'driver'
      ) {
        return [
          {
            tab:
              'driver',
            label:
              'Reparto',
            icon:
              '➜',
            badge:
              driverOrdersCount,
          },
          {
            tab:
              'attendance',
            label:
              'Asistencia',
            icon:
              '◷',
          },
        ];
      }

      const next:
        NavigationItem[] =
        [
          {
            tab:
              'pos',
            label:
              'Menú',
            icon:
              '▦',
          },
        ];

      if (
        business?.features
          .kitchenEnabled
      ) {
        next.push({
          tab:
            'kitchen',
          label:
            'Pedidos',
          icon:
            '☷',
          badge:
            pendingOrdersCount,
        });
      }

      next.push({
        tab:
          'sales',
        label:
          'Ventas',
        icon:
          '⌁',
      });

      if (
        business?.features
          .loyaltyEnabled
      ) {
        next.push({
          tab:
            'loyalty',
          label:
            'Recompensas',
          icon:
            '◇',
        });
      }

      if (
        canManageCash(
          user,
        )
      ) {
        next.push({
          tab:
            'cash',
          label:
            'Caja',
          icon:
            '$',
        });
      }

      if (
        business?.features
          .eventsEnabled &&
        canManageCatalog(
          user,
        )
      ) {
        next.push({
          tab:
            'events',
          label:
            'Eventos',
          icon:
            '✦',
          badge:
            newEventRequestsCount,
        });
      }

      if (
        business?.features
          .deliveryEnabled &&
        canAccessDriverOrders(
          user,
        )
      ) {
        next.push({
          tab:
            'driver',
          label:
            'Reparto',
          icon:
            '➜',
          badge:
            driverOrdersCount,
        });
      }

      next.push({
        tab:
          'attendance',
        label:
          'Asistencia',
        icon:
          '◷',
      });

      if (
        user?.role ===
        'admin'
      ) {
        next.push({
          tab:
            'ai-inbox',
          label:
            'Inbox IA',
          icon:
            '✣',
          badge:
            aiHandoffPendingCount,
        });

        next.push({
          tab:
            'feedback',
          label:
            'Sugerencias',
          icon:
            '◌',
          badge:
            feedbackPendingCount,
        });
      }

      if (
        canAccessAdminPanel(
          user,
        )
      ) {
        next.push({
          tab:
            'admin',
          label:
            'Admin',
          icon:
            '⚙',
        });
      }

      return next;
    }, [
      user,
      business?.features
        .kitchenEnabled,
      business?.features
        .loyaltyEnabled,
      business?.features
        .eventsEnabled,
      business?.features
        .deliveryEnabled,
      pendingOrdersCount,
      newEventRequestsCount,
      driverOrdersCount,
      aiHandoffPendingCount,
      feedbackPendingCount,
    ]);

  const activeItem =
    items.find(
      item =>
        item.tab ===
        activeTab,
    ) ??
    items[0];

  const goTo = (
    tab: MainTab,
  ): void => {
    setActiveTab(
      tab,
    );

    setDrawerOpen(
      false,
    );
  };

  const topInset =
    Math.max(
      0,
      insets.top,
    );

  const drawerTop =
    Math.max(
      10,
      topInset + 8,
    );

  const drawerBottom =
    Math.max(
      12,
      insets.bottom + 12,
    );

  return (
    <>
      <View
        style={[
          localStyles.header,

          {
            paddingHorizontal: compactHeader ? 10 : 18,
            gap: compactHeader ? 6 : 12,
            minHeight:
              66 +
              topInset,

            paddingTop:
              topInset +
              8,

            backgroundColor:
              palette.surface,

            borderBottomColor:
              palette.border,
          },
        ]}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Abrir navegación"
          activeOpacity={
            0.8
          }
          onPress={() =>
            setDrawerOpen(
              true,
            )
          }
          style={[
            localStyles.menuButton,

            {
              borderColor:
                palette.border,

              backgroundColor:
                palette.surfaceInteractive,
            },
          ]}
        >
          <View
            style={
              localStyles.menuGlyph
            }
          >
            <View
              style={[
                localStyles.menuLine,
                {
                  backgroundColor:
                    palette.text,
                },
              ]}
            />

            <View
              style={[
                localStyles.menuLine,
                localStyles.menuLineShort,
                {
                  backgroundColor:
                    palette.text,
                },
              ]}
            />

            <View
              style={[
                localStyles.menuLine,
                {
                  backgroundColor:
                    palette.text,
                },
              ]}
            />
          </View>
        </TouchableOpacity>

        <View
          style={
            localStyles.activeModule
          }
        >
          {!compactHeader ? (
            <Text
              style={[
                localStyles.moduleEyebrow,

                {
                  color:
                    palette.primary,
                },
              ]}
              numberOfLines={
                1
              }
            >
              {moduleDescription(
                activeTab,
              )}
            </Text>
          ) : null}

          <View
            style={
              localStyles.moduleTitleRow
            }
          >
            <Text
              style={[
                localStyles.activeModuleText,

                {
                  color:
                    palette.text,
                },
              ]}
              numberOfLines={
                1
              }
            >
              {activeItem?.label ??
                ''}
            </Text>

            {activeItem
              ?.badge &&
            activeItem.badge >
              0 ? (
              <View
                style={[
                  localStyles.headerBadge,

                  {
                    backgroundColor:
                      palette.primary,
                  },
                ]}
              >
                <Text
                  style={[
                    localStyles.headerBadgeText,

                    {
                      color:
                        palette.onPrimary,
                    },
                  ]}
                >
                  {activeItem.badge >
                  99
                    ? '99+'
                    : activeItem.badge}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View
          style={
            localStyles.headerSpacer
          }
        />

        <ZoomControl />
        <View
          style={
            localStyles.brandBlock
          }
        >
          {logoSource ? (
            <Image
              source={
                logoSource
              }
              style={[
                localStyles.logo,

                compactHeader
                  ? localStyles.logoCompact
                  : null,
              ]}
              resizeMode="contain"
            />
          ) : (
            <Text
              style={[
                localStyles.businessName,

                {
                  color:
                    palette.text,
                },
              ]}
              numberOfLines={
                1
              }
            >
              {businessName}
            </Text>
          )}
        </View>
      </View>

      <Modal
        visible={
          drawerOpen
        }
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() =>
          setDrawerOpen(
            false,
          )
        }
      >
        <View
          style={
            localStyles.modalRoot
          }
        >
          <TouchableOpacity
            activeOpacity={
              1
            }
            style={[
              localStyles.backdrop,

              {
                backgroundColor:
                  palette.overlay,
              },
            ]}
            onPress={() =>
              setDrawerOpen(
                false,
              )
            }
          />

          <View
            style={[
              localStyles.drawer,

              {
                top:
                  drawerTop,

                bottom:
                  drawerBottom,

                height:
                  Math.max(
                    320,
                    windowHeight -
                      drawerTop -
                      drawerBottom,
                  ),

                backgroundColor:
                  palette.surfaceRaised,

                borderColor:
                  palette.border,
              },
            ]}
          >
            <View
              style={[
                localStyles.drawerTopAccent,

                {
                  backgroundColor:
                    palette.primary,
                },
              ]}
            />

            <View
              style={[
                localStyles.drawerHeader,

                {
                  borderBottomColor:
                    palette.border,
                },
              ]}
            >
              <View
                style={
                  localStyles.drawerIdentity
                }
              >
                <View
                  style={[
                    localStyles.drawerBrandMark,

                    {
                      backgroundColor:
                        palette.primaryFaint,

                      borderColor:
                        palette.border,
                    },
                  ]}
                >
                  {logoSource ? (
                    <Image
                      source={
                        logoSource
                      }
                      style={
                        localStyles.drawerLogo
                      }
                      resizeMode="contain"
                    />
                  ) : (
                    <Text
                      style={[
                        localStyles.drawerBrandFallback,

                        {
                          color:
                            palette.primary,
                        },
                      ]}
                    >
                      D
                    </Text>
                  )}
                </View>

                <View
                  style={
                    localStyles.drawerIdentityText
                  }
                >
                  <Text
                    style={[
                      localStyles.drawerBusiness,

                      {
                        color:
                          palette.text,
                      },
                    ]}
                    numberOfLines={
                      1
                    }
                  >
                    {businessName}
                  </Text>

                  <Text
                    style={[
                      localStyles.drawerSubtitle,

                      {
                        color:
                          palette.textMuted,
                      },
                    ]}
                    numberOfLines={
                      1
                    }
                  >
                    Dorian POS ·{' '}
                    {roleLabel(
                      user?.role,
                    )}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Cerrar navegación"
                onPress={() =>
                  setDrawerOpen(
                    false,
                  )
                }
                style={[
                  localStyles.closeButton,

                  {
                    borderColor:
                      palette.border,

                    backgroundColor:
                      palette.surfaceInteractive,
                  },
                ]}
              >
                <Text
                  style={[
                    localStyles.closeText,

                    {
                      color:
                        palette.text,
                    },
                  ]}
                >
                  ×
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={
                localStyles.navScroll
              }
              contentContainerStyle={[
                localStyles.navContent,

                {
                  paddingBottom:
                    Math.max(
                      34,
                      insets.bottom +
                        24,
                    ),
                },
              ]}
              showsVerticalScrollIndicator={
                false
              }
              nestedScrollEnabled
              bounces={
                false
              }
            >
              <Text
                style={[
                  localStyles.navSectionLabel,

                  {
                    color:
                      palette.textSoft,
                  },
                ]}
              >
                NAVEGACIÓN
              </Text>

              <View
                style={
                  localStyles.navList
                }
              >
                {items.map(
                  item => {
                    const active =
                      item.tab ===
                      activeTab;

                    return (
                      <TouchableOpacity
                        key={
                          item.tab
                        }
                        activeOpacity={
                          0.82
                        }
                        onPress={() =>
                          goTo(
                            item.tab,
                          )
                        }
                        style={[
                          localStyles.navItem,

                          {
                            backgroundColor:
                              active
                                ? palette.primaryFaint
                                : 'transparent',

                            borderColor:
                              active
                                ? palette.primary
                                : 'transparent',
                          },
                        ]}
                      >
                        <View
                          style={[
                            localStyles.navIconBox,

                            {
                              backgroundColor:
                                active
                                  ? palette.primarySoft
                                  : palette.surfaceInteractive,

                              borderColor:
                                active
                                  ? palette.primary
                                  : palette.border,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              localStyles.navIcon,

                              {
                                color:
                                  active
                                    ? palette.primary
                                    : palette.textMuted,
                              },
                            ]}
                          >
                            {
                              item.icon
                            }
                          </Text>
                        </View>

                        <View
                          style={
                            localStyles.navTextBox
                          }
                        >
                          <Text
                            style={[
                              localStyles.navLabel,

                              {
                                color:
                                  active
                                    ? palette.text
                                    : palette.textMuted,
                              },
                            ]}
                            numberOfLines={
                              1
                            }
                          >
                            {
                              item.label
                            }
                          </Text>

                          {active ? (
                            <Text
                              style={[
                                localStyles.navCurrentText,

                                {
                                  color:
                                    palette.primary,
                                },
                              ]}
                            >
                              Módulo actual
                            </Text>
                          ) : null}
                        </View>

                        {item.badge &&
                        item.badge >
                          0 ? (
                          <View
                            style={[
                              localStyles.badge,

                              {
                                backgroundColor:
                                  palette.primary,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                localStyles.badgeText,

                                {
                                  color:
                                    palette.onPrimary,
                                },
                              ]}
                            >
                              {item.badge >
                              99
                                ? '99+'
                                : item.badge}
                            </Text>
                          </View>
                        ) : (
                          <Text
                            style={[
                              localStyles.chevron,

                              {
                                color:
                                  active
                                    ? palette.primary
                                    : palette.textSoft,
                              },
                            ]}
                          >
                            ›
                          </Text>
                        )}
                      </TouchableOpacity>
                    );
                  },
                )}
              </View>

              <View
                style={[
                  localStyles.userCard,

                  {
                    backgroundColor:
                      palette.surface,

                    borderColor:
                      palette.border,
                  },
                ]}
              >
                <View
                  style={
                    localStyles.userAvatar
                  }
                >
                  <Text
                    style={[
                      localStyles.userAvatarText,

                      {
                        color:
                          palette.primary,
                      },
                    ]}
                  >
                    {String(
                      user?.fullName ||
                        user?.email ||
                        'U',
                    )
                      .trim()
                      .charAt(
                        0,
                      )
                      .toUpperCase()}
                  </Text>
                </View>

                <View
                  style={
                    localStyles.userInfo
                  }
                >
                  <Text
                    style={[
                      localStyles.userName,

                      {
                        color:
                          palette.text,
                      },
                    ]}
                    numberOfLines={
                      1
                    }
                  >
                    {user?.fullName ||
                      user?.email ||
                      'Usuario'}
                  </Text>

                  <Text
                    style={[
                      localStyles.userRole,

                      {
                        color:
                          palette.textMuted,
                      },
                    ]}
                  >
                    {roleLabel(
                      user?.role,
                    )}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={
                  0.8
                }
                onPress={() => {
                  setDrawerOpen(
                    false,
                  );

                  logout();
                }}
                style={[
                  localStyles.logoutButton,

                  {
                    borderColor:
                      palette.danger,

                    backgroundColor:
                      palette.dangerSoft,
                  },
                ]}
              >
                <Text
                  style={[
                    localStyles.logoutText,

                    {
                      color:
                        palette.danger,
                    },
                  ]}
                >
                  Cerrar sesión
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const localStyles =
  StyleSheet.create({
    header: {
      flexDirection:
        'row',

      alignItems:
        'center',

      paddingHorizontal:
        18,

      paddingBottom:
        8,

      gap:
        12,

      borderBottomWidth:
        StyleSheet.hairlineWidth,
    },

    menuButton: {
      width:
        44,

      height:
        44,

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.md,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    menuGlyph: {
      width:
        19,

      gap:
        4,
    },

    menuLine: {
      width:
        19,

      height:
        2,

      borderRadius:
        999,
    },

    menuLineShort: {
      width:
        13,
    },

    activeModule: {
      flexShrink: 1,
      minWidth:
        0,

      maxWidth:
        '45%',

      justifyContent:
        'center',
    },

    moduleEyebrow: {
      marginBottom:
        2,

      fontSize:
        9,

      lineHeight:
        11,

      fontWeight:
        '900',

      letterSpacing:
        0.8,

      textTransform:
        'uppercase',
    },

    moduleTitleRow: {
      flexDirection:
        'row',

      alignItems:
        'center',

      gap:
        7,
    },

    activeModuleText: {
      flexShrink:
        1,

      fontSize:
        17,

      lineHeight:
        21,

      fontWeight:
        '900',
    },

    headerSpacer: {
      flex:
        1,
    },

    headerBadge: {
      minWidth:
        22,

      height:
        22,

      paddingHorizontal:
        6,

      borderRadius:
        dorianUi.radius.pill,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    headerBadgeText: {
      fontSize:
        10,

      fontWeight:
        '900',
    },

    brandBlock: {
      flexShrink: 1,
      minWidth:
        66,

      alignItems:
        'flex-end',

      justifyContent:
        'center',
    },

    logo: {
      width:
        78,

      height:
        42,
    },

    logoCompact: {
      width:
        66,

      height:
        38,
    },

    businessName: {
      maxWidth:
        140,

      fontSize:
        16,

      fontWeight:
        '900',
    },

    modalRoot: {
      flex:
        1,
    },

    backdrop: {
      ...StyleSheet.absoluteFillObject,
    },

    drawer: {
      position:
        'absolute',

      left:
        10,

      width:
        '86%',

      maxWidth:
        390,

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.xl,

      overflow:
        'hidden',

      shadowColor:
        '#000000',

      shadowOffset: {
        width:
          0,

        height:
          12,
      },

      shadowOpacity:
        0.28,

      shadowRadius:
        28,

      elevation:
        20,
    },

    drawerTopAccent: {
      width:
        54,

      height:
        4,

      marginTop:
        10,

      marginLeft:
        18,

      borderRadius:
        999,
    },

    drawerHeader: {
      minHeight:
        84,

      flexDirection:
        'row',

      alignItems:
        'center',

      gap:
        10,

      paddingHorizontal:
        16,

      borderBottomWidth:
        StyleSheet.hairlineWidth,
    },

    drawerIdentity: {
      flex:
        1,

      minWidth:
        0,

      flexDirection:
        'row',

      alignItems:
        'center',

      gap:
        11,
    },

    drawerBrandMark: {
      width:
        58,

      height:
        48,

      borderRadius:
        dorianUi.radius.md,

      borderWidth:
        1,

      alignItems:
        'center',

      justifyContent:
        'center',

      overflow:
        'hidden',
    },

    drawerLogo: {
      width:
        50,

      height:
        38,
    },

    drawerBrandFallback: {
      fontSize:
        22,

      fontWeight:
        '900',
    },

    drawerIdentityText: {
      flex:
        1,

      minWidth:
        0,
    },

    drawerBusiness: {
      fontSize:
        16,

      lineHeight:
        20,

      fontWeight:
        '900',
    },

    drawerSubtitle: {
      marginTop:
        3,

      fontSize:
        10,

      lineHeight:
        14,

      fontWeight:
        '700',
    },

    closeButton: {
      width:
        40,

      height:
        40,

      borderRadius:
        dorianUi.radius.md,

      borderWidth:
        1,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    closeText: {
      marginTop:
        -2,

      fontSize:
        24,

      lineHeight:
        28,

      fontWeight:
        '500',
    },

    navScroll: {
      flex:
        1,

      minHeight:
        0,
    },

    navContent: {
      paddingHorizontal:
        14,

      paddingTop:
        16,

      gap:
        14,
    },

    navSectionLabel: {
      paddingHorizontal:
        5,

      fontSize:
        9,

      fontWeight:
        '900',

      letterSpacing:
        1.05,
    },

    navList: {
      gap:
        5,
    },

    navItem: {
      minHeight:
        56,

      flexDirection:
        'row',

      alignItems:
        'center',

      gap:
        11,

      paddingHorizontal:
        8,

      paddingVertical:
        6,

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.md,
    },

    navIconBox: {
      width:
        38,

      height:
        38,

      borderRadius:
        12,

      borderWidth:
        1,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    navIcon: {
      fontSize:
        17,

      lineHeight:
        20,

      fontWeight:
        '900',

      textAlign:
        'center',
    },

    navTextBox: {
      flex:
        1,

      minWidth:
        0,
    },

    navLabel: {
      fontSize:
        13,

      lineHeight:
        16,

      fontWeight:
        '900',
    },

    navCurrentText: {
      marginTop:
        2,

      fontSize:
        8,

      fontWeight:
        '800',

      letterSpacing:
        0.35,

      textTransform:
        'uppercase',
    },

    badge: {
      minWidth:
        24,

      height:
        24,

      paddingHorizontal:
        6,

      borderRadius:
        dorianUi.radius.pill,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    badgeText: {
      fontSize:
        10,

      fontWeight:
        '900',
    },

    chevron: {
      paddingHorizontal:
        5,

      fontSize:
        25,

      lineHeight:
        28,

      fontWeight:
        '300',
    },

    userCard: {
      minHeight:
        68,

      marginTop:
        5,

      flexDirection:
        'row',

      alignItems:
        'center',

      gap:
        10,

      padding:
        11,

      borderRadius:
        dorianUi.radius.md,

      borderWidth:
        1,
    },

    userAvatar: {
      width:
        40,

      height:
        40,

      borderRadius:
        dorianUi.radius.pill,

      alignItems:
        'center',

      justifyContent:
        'center',

      backgroundColor:
        'rgba(255,255,255,0.05)',
    },

    userAvatarText: {
      fontSize:
        16,

      fontWeight:
        '900',
    },

    userInfo: {
      flex:
        1,

      minWidth:
        0,
    },

    userName: {
      fontSize:
        12,

      lineHeight:
        16,

      fontWeight:
        '900',
    },

    userRole: {
      marginTop:
        2,

      fontSize:
        10,

      fontWeight:
        '700',
    },

    logoutButton: {
      minHeight:
        44,

      marginBottom:
        4,

      borderWidth:
        1,

      borderRadius:
        dorianUi.radius.md,

      alignItems:
        'center',

      justifyContent:
        'center',
    },

    logoutText: {
      fontSize:
        12,

      fontWeight:
        '900',
    },
  });
