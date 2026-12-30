import React, {
  useEffect,
  useMemo,
  useState,
} from 'react';

import { Text, TextInput } from '../../context/AppZoom';
import {
  Modal,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  AdminProducts,
} from '../../components/admin/products/AdminProducts';

import {
  AdminCategories,
} from '../../components/admin/categories/AdminCategories';

import {
  AdminModifiers,
} from '../../components/admin/modifiers/AdminModifiers';

import {
  AdminPrinter,
} from '../../components/admin/printer/AdminPrinter';

import {
  AdminReports,
} from '../../components/admin/reports/AdminReports';

import {
  AdminPromotions,
} from '../../components/admin/promotions/AdminPromotions';

import {
  AdminBusinessHours,
} from '../../components/admin/business-hours/AdminBusinessHours';

import {
  AdminFeedback,
} from '../../components/admin/feedback/AdminFeedback';

import {
  AdminDeliverySettings,
} from '../../components/admin/delivery/AdminDeliverySettings';

import {
  AdminUsers,
} from '../../components/admin/users/AdminUsers';

import {
  AdminLoyalty,
} from '../../components/admin/loyalty/AdminLoyalty';

import {
  AdminBusinessSettings,
} from '../../components/admin/business-settings/AdminBusinessSettings';

import {
  AdminExpenses,
} from '../../components/admin/expenses/AdminExpenses';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  useAuth,
} from '../../context/AuthContext';


import { AdminDashboard } from '../../components/admin/dashboard/AdminDashboard';
import { AdminRefundSettings } from '../../components/admin/refunds/AdminRefundSettings';
import { AdminWebBanners } from '../../components/admin/web-banners/AdminWebBanners';
import { AdminEvents } from '../../components/admin/events/AdminEvents';
import { AdminInvoicing } from '../../components/admin/invoicing/AdminInvoicing';
import { AdminInventory } from '../../components/admin/inventory/AdminInventory';
import { AdminPurchases } from '../../components/admin/purchases/AdminPurchases';
import { AdminNotifications } from '../../components/admin/notifications/AdminNotifications';
import { AdminCrm } from '../../components/admin/crm/AdminCrm';
import { AdminMarketing } from '../../components/admin/marketing/AdminMarketing';
import { appVersionLabel } from '../../Utils/appVersion';
import { AdminAttendance } from '../../components/admin/attendance/admin-attendance/AdminAttendance';
import { AdminPayroll } from '../../components/admin/payroll/AdminPayroll';
import { AdminPaymentSettings } from '../../components/admin/payment-settings/AdminPaymentSettings';
import { AdminAiOrders } from '../../components/admin/ai-orders/AdminAiOrders';
import { AdminAiHandoffInbox } from '../../components/admin/ai-handoff/AdminAiHandoffInbox';
import { AdminMenuPdf } from '../../components/admin/menu-pdf/AdminMenuPdf';
import {
  getAiHandoffPendingCount,
  subscribeAiHandoffRealtime,
} from '../../services/aiHandoffService';

type AdminSection =
  | 'dashboard'
  | 'business'
  | 'products'
  | 'inventory'
  | 'purchases'
  | 'notifications'
  | 'crm'
  | 'marketing'
  | 'categories'
  | 'modifiers'
  | 'users'
  | 'attendance'
  | 'payroll'
  | 'payments'
  | 'ai-orders'
  | 'ai-inbox'
  | 'reports'
  | 'expenses'
  | 'printer'
  | 'menu-pdf'
  | 'promotions'
  | 'loyalty'
  | 'hours'
  | 'delivery'
  | 'feedback'
  | 'web-banners'
  | 'events'
  | 'invoicing'
  | 'refunds';

const lastAdminSectionByRole:
  Record<string, AdminSection | undefined> =
  {};

function getInitialAdminSection(
  role:
    string | null | undefined,
): AdminSection {
  const roleKey =
    role ?? 'unknown';

  return (
    lastAdminSectionByRole[
      roleKey
    ] ??
    (
      role === 'accountant'
        ? 'payroll'
        : 'dashboard'
    )
  );
}

interface AdminSectionOption {
  key: AdminSection;
  label: string;
  icon: string;
  badge?: number;
}

interface AdminScreenProps {
  onProductsChanged:
  () => Promise<void>;
  onCategoriesChanged:
  () => Promise<void>;
  onModifiersChanged:
  () => Promise<void>;
  forceSectionSelector?: boolean;
}

export function AdminScreen({
  onProductsChanged,
  onCategoriesChanged,
  onModifiersChanged,
  forceSectionSelector = false,
}: AdminScreenProps) {
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState('');
  const {
    business,
    theme,
  } = useBusiness();

  const {
    user,
  } = useAuth();

  const isPhone =
    width < 700;

  const useSectionSelector =
    width < 1024 || forceSectionSelector;

  const [
    activeSection,
    setActiveSection,
  ] =
    useState<AdminSection>(
      () =>
        getInitialAdminSection(
          user?.role,
        ),
    );

  const [
    sectionSelectorVisible,
    setSectionSelectorVisible,
  ] =
    useState(false);


  const [
    aiHandoffPendingCount,
    setAiHandoffPendingCount,
  ] =
    useState(0);

  const businessName =
    business?.identity
      .businessName ??
    'Dorian POS';

  useEffect(
    () => {
      if (
        user?.role !==
        'admin'
      ) {
        setAiHandoffPendingCount(
          0,
        );

        return;
      }

      let active =
        true;

      const refreshCount =
        async (): Promise<void> => {
          try {
            const count =
              await getAiHandoffPendingCount();

            if (active) {
              setAiHandoffPendingCount(
                count,
              );
            }
          } catch (
            error
          ) {
            console.warn(
              'No se pudo actualizar el contador de Inbox IA:',
              error,
            );
          }
        };

      void refreshCount();

      const unsubscribe =
        subscribeAiHandoffRealtime(
          () => {
            void refreshCount();
          },
        );

      return () => {
        active =
          false;

        unsubscribe();
      };
    },
    [
      user?.role,
    ],
  );

  const availableSections =
    useMemo<
      AdminSectionOption[]
    >(
      () => {
        const sections:
          AdminSectionOption[] = [
            {
              key:
                'dashboard',
              label:
                'RESUMEN',
              icon:
                '📈',
            },
            {
              key:
                'business',
              label:
                'NEGOCIO',
              icon:
                '🏪',
            },
            {
              key:
                'products',
              label:
                'PRODUCTOS',
              icon:
                '📦',
            },
            {
              key:
                'inventory',
              label:
                'INVENTARIO',
              icon:
                '🧺',
            },
            {
              key:
                'purchases',
              label:
                'COMPRAS',
              icon:
                '🛒',
            },
            {
              key:
                'notifications',
              label:
                'NOTIFICACIONES',
              icon:
                '🔔',
            },
            {
              key:
                'crm',
              label:
                'CRM',
              icon:
                '👥',
            },
            {
              key:
                'marketing',
              label:
                'MARKETING',
              icon:
                '📣',
            },
            {
              key:
                'categories',
              label:
                'CATEGORÍAS',
              icon:
                '🗂️',
            },
            {
              key:
                'modifiers',
              label:
                'MODIFICADORES',
              icon:
                '⚙️',
            },
            {
              key:
                'users',
              label:
                'USUARIOS',
              icon:
                '👥',
            },
            {
              key:
                'attendance',
              label:
                'ASISTENCIA',
              icon:
                '🕐',
            },
            {
              key:
                'payroll',
              label:
                'NÓMINA',
              icon:
                '💵',
            },
            {
              key:
                'payments',
              label:
                'PAGOS',
              icon:
                '🏦',
            },
            {
              key:
                'ai-orders',
              label:
                'IA ORDERS',
              icon:
                '🤖',
            },
            {
              key:
                'reports',
              label:
                'REPORTES',
              icon:
                '📊',
            },
            {
              key:
                'expenses',
              label:
                'EGRESOS',
              icon:
                '💸',
            },
            {
              key:
                'printer',
              label:
                'IMPRESORA',
              icon:
                '🖨️',
            },
            {
              key:
                'menu-pdf',
              label:
                'MENÚ PDF',
              icon:
                '📄',
            },
          ];

        if (
          business?.features
            .promotionsEnabled
        ) {
          sections.push({
            key:
              'promotions',
            label:
              'PROMOCIONES',
            icon:
              '🎟️',
          });
        }

        if (
          business?.features
            .loyaltyEnabled
        ) {
          sections.push({
            key:
              'loyalty',
            label:
              'RECOMPENSAS',
            icon:
              '🎁',
          });
        }
        sections.push({
          key:
            'hours',
          label:
            'HORARIOS',
          icon:
            '🕐',
        });

        if (
          business?.features
            .deliveryEnabled
        ) {
          sections.push({
            key:
              'delivery',
            label:
              'ENTREGAS',
            icon:
              '🚚',
          });
        }
        if (
          business?.features
            .eventsEnabled
        ) {
          sections.push({
            key:
              'events',
            label:
              'EVENTOS',
            icon:
              '🎉',
          });
        }
        if (
          business?.features
            .invoicingEnabled
        ) {
          sections.push({
            key:
              'invoicing',
            label:
              'FACTURACIÓN',
            icon:
              '🧾',
          });
        }
        sections.push({
          key:
            'refunds',
          label:
            'DEVOLUCIONES',
          icon:
            '↩️',
        });
        sections.push({
          key:
            'web-banners',
          label:
            'PUBLICIDAD',
          icon:
            '🖼️',
        });

        if (
          user?.role === 'accountant'
        ) {
          return sections.filter(
            section =>
              section.key === 'payroll',
          );
        }

        return sections.sort(
          (left, right) =>
            left.label.localeCompare(
              right.label,
              'es',
              { sensitivity: 'base' },
            ),
        );
      },
      [
        user?.role,
        aiHandoffPendingCount,
        business?.features
          .deliveryEnabled,
        business?.features
          .eventsEnabled,
        business?.features
          .invoicingEnabled,
        business?.features
          .loyaltyEnabled,
        business?.features
          .promotionsEnabled,
      ],
    );

  const activeSectionOption =
    useMemo(
      () =>
        availableSections.find(
          section =>
            section.key ===
            activeSection,
        ) ??
        availableSections[0],
      [
        activeSection,
        availableSections,
      ],
    );

  useEffect(
    () => {
      lastAdminSectionByRole[
        user?.role ??
        'unknown'
      ] =
        activeSection;
    },
    [
      activeSection,
      user?.role,
    ],
  );

  useEffect(() => {
    const activeSectionExists =
      availableSections.some(
        section =>
          section.key ===
          activeSection,
      );

    if (
      !activeSectionExists &&
      availableSections.length >
      0
    ) {
      setActiveSection(
        availableSections[0].key,
      );
    }
  }, [
    activeSection,
    availableSections,
  ]);

  const handleSelectSection =
    (
      section:
        AdminSection,
    ): void => {
      setSearch('');
      setActiveSection(
        section,
      );
      setSectionSelectorVisible(
        false,
      );
    };

  const renderContent =
    () => {
      if (
        activeSection ===
        'dashboard'
      ) {
        return (
          <AdminDashboard />
        );
      }
      if (
        activeSection ===
        'business'
      ) {
        return (
          <AdminBusinessSettings />
        );
      }
      if (
        activeSection ===
        'products'
      ) {
        return (
          <AdminProducts
            onProductsChanged={
              onProductsChanged
            }
          />
        );
      }
      if (
        activeSection ===
        'inventory'
      ) {
        return (
          <AdminInventory />
        );
      }
      if (
        activeSection ===
        'purchases'
      ) {
        return (
          <AdminPurchases />
        );
      }
      if (
        activeSection ===
        'notifications'
      ) {
        return (
          <AdminNotifications
            onNavigateToInventory={
              () =>
                setActiveSection(
                  'inventory',
                )
            }
          />
        );
      }
      if (
        activeSection ===
        'crm'
      ) {
        return (
          <AdminCrm />
        );
      }
      if (
        activeSection ===
        'marketing'
      ) {
        return (
          <AdminMarketing />
        );
      }
      if (
        activeSection ===
        'categories'
      ) {
        return (
          <AdminCategories
            onCategoriesChanged={
              onCategoriesChanged
            }
          />
        );
      }

      if (
        activeSection ===
        'modifiers'
      ) {
        return (
          <AdminModifiers
            onModifiersChanged={
              onModifiersChanged
            }
          />
        );
      }
      if (
        activeSection ===
        'users'
      ) {
        return (
          <AdminUsers />
        );
      }
      if (
        activeSection ===
        'attendance'
      ) {
        return (
          <AdminAttendance />
        );
      }
      if (
        activeSection ===
        'payroll'
      ) {
        return (
          <AdminPayroll />
        );
      }
      if (
        activeSection ===
        'payments'
      ) {
        return (
          <AdminPaymentSettings />
        );
      }
      if (
        activeSection ===
        'ai-orders'
      ) {
        return (
          <AdminAiOrders />
        );
      }
      if (
        activeSection ===
        'ai-inbox'
      ) {
        return (
          <AdminAiHandoffInbox />
        );
      }
      if (
        activeSection ===
        'reports'
      ) {
        return (
          <AdminReports />
        );
      }
      if (
        activeSection ===
        'expenses'
      ) {
        return (
          <AdminExpenses />
        );
      }
      if (
        activeSection ===
        'printer'
      ) {
        return (
          <AdminPrinter />
        );
      }
      if (
        activeSection ===
        'menu-pdf'
      ) {
        return (
          <AdminMenuPdf />
        );
      }
      if (
        activeSection ===
        'promotions'
      ) {
        if (
          !business?.features
            .promotionsEnabled
        ) {
          return null;
        }
        return (
          <AdminPromotions />
        );
      }
      if (
        activeSection ===
        'loyalty'
      ) {
        if (
          !business?.features
            .loyaltyEnabled
        ) {
          return null;
        }
        return (
          <AdminLoyalty />
        );
      }

      if (
        activeSection ===
        'hours'
      ) {
        return (
          <AdminBusinessHours />
        );
      }

      if (
        activeSection ===
        'delivery'
      ) {
        if (
          !business?.features
            .deliveryEnabled
        ) {
          return null;
        }
        return (
          <AdminDeliverySettings />
        );
      }
      if (
        activeSection ===
        'events'
      ) {
        if (
          !business?.features
            .eventsEnabled
        ) {
          return null;
        }

        return (
          <AdminEvents />
        );
      }

      if (
        activeSection ===
        'invoicing'
      ) {
        if (
          !business?.features
            .invoicingEnabled
        ) {
          return null;
        }

        return (
          <AdminInvoicing />
        );
      }

      if (
        activeSection ===
        'refunds'
      ) {
        return (
          <AdminRefundSettings />
        );
      }
      if (
        activeSection ===
        'web-banners'
      ) {
        return (
          <AdminWebBanners />
        );
      }

      if (
        activeSection ===
        'feedback'
      ) {
        return (
          <AdminFeedback />
        );
      }
      return null;
    };


  const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const groups: Record<string, AdminSection[]> = {
    'Operación': ['dashboard', 'inventory', 'purchases', 'events', 'delivery', 'hours'],
    'Catálogo': ['products', 'categories', 'modifiers', 'menu-pdf', 'promotions'],
    'Clientes y web': ['crm', 'marketing', 'loyalty', 'feedback', 'web-banners', 'ai-orders', 'ai-inbox'],
    'Equipo': ['users', 'attendance', 'payroll'],
    'Finanzas': ['reports', 'payments', 'expenses', 'invoicing', 'refunds'],
    'Configuración': ['business', 'printer', 'notifications'],
  };
  const results = availableSections.filter(item => normalize(item.label + ' ' + item.key).includes(normalize(search)));
  const directory = (
    <View style={{flex: 1, padding: 12, gap: 10, backgroundColor: theme.surface}}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
        <View style={{flex: 1}}>
          <Text style={{color: theme.text, fontSize: 18, fontWeight: '900'}}>Administración</Text>
          <Text numberOfLines={1} style={{color: theme.textMuted, marginTop: 3}}>{businessName}</Text>
        </View>
        {useSectionSelector && <TouchableOpacity accessibilityLabel="Cerrar" onPress={() => setSectionSelectorVisible(false)}>
          <Text style={{color: theme.text, fontSize: 24, padding: 8}}>×</Text>
        </TouchableOpacity>}
      </View>
      <TextInput placeholder="Buscar módulo" accessibilityLabel="Buscar módulo" placeholderTextColor={theme.textMuted}
        value={search} onChangeText={setSearch} style={{borderRadius: 14, minHeight: 46, paddingHorizontal: 12,
          fontSize: 16, backgroundColor: theme.background, color: theme.text}} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap: 4, paddingBottom: 24}}>
        {!results.length && <Text style={{color: theme.textMuted}}>Sin coincidencias</Text>}
        {Object.entries(groups).map(([label, keys]) => {
          const options = results.filter(item => keys.includes(item.key));
          return !options.length ? null : (
            <View key={label}>
              <Text style={{color: theme.textMuted, fontSize: 12, fontWeight: '800', margin: 10}}>{label.toUpperCase()}</Text>
              {options.map(item => {
                const selected = activeSection === item.key;
                const color = selected ? theme.onPrimary : theme.text;
                return (
                  <TouchableOpacity key={item.key} accessibilityRole="button" accessibilityState={{selected}}
                    onPress={() => handleSelectSection(item.key)}
                    style={{flexDirection: 'row', alignItems: 'center', gap: 9, padding: 10, minHeight: 44,
                      borderRadius: 12, backgroundColor: selected ? theme.primary : theme.surface}}>
                    <Text style={{color}}>{item.icon}</Text>
                    <Text style={{flex: 1, color, fontWeight: selected ? '900' : '600'}}>{item.label}</Text>
                    {!!item.badge && <Text style={{color, fontWeight: '900'}}>{item.badge}</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
      <Text style={{color: theme.textMuted, fontSize: 11}}>{appVersionLabel}</Text>
    </View>
  );
  return (
    <View style={{flex: 1, flexDirection: useSectionSelector ? 'column' : 'row', backgroundColor: theme.background}}>
      {useSectionSelector ? (
        <TouchableOpacity accessibilityRole="button" onPress={() => { setSearch(''); setSectionSelectorVisible(true); }}
          style={{flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10, backgroundColor: theme.surface}}>
          <Text style={{color: theme.primary, fontSize: 20}}>☰</Text>
          <Text style={{color: theme.text, flex: 1, fontWeight: '800'}}>{activeSectionOption?.label}</Text>
          <Text style={{color: theme.primary, fontWeight: '700'}}>Módulos</Text>
        </TouchableOpacity>
      ) : <View style={{width: 242}}>{directory}</View>}
      <View style={{flex: 1, minWidth: 0, padding: isPhone ? 8 : 16}}>{activeSectionOption?.key === activeSection && renderContent()}</View>
      <Modal visible={useSectionSelector && sectionSelectorVisible} transparent animationType="fade"
        onRequestClose={() => setSectionSelectorVisible(false)}>
        <SafeAreaView style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', flexDirection: 'row'}}>
          <View style={{width: '94%', maxWidth: 440}}>{directory}</View>
          <TouchableOpacity style={{flex: 1}} accessibilityLabel="Cerrar" onPress={() => setSectionSelectorVisible(false)} />
        </SafeAreaView>
      </Modal>
    </View>
  );
}
