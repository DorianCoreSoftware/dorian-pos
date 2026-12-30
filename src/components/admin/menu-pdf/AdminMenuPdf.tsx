import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { Text, TextInput } from '../../../context/AppZoom';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';

import { useBusiness } from '../../../context/BusinessContext';
import {
  downloadMenuPdf,
  getMenuPdfPreviewData,
  MenuPdfPreviewData,
} from '../../../services/menuPdfService';
import {
  getMenuPdfCategoryOrder,
  getMenuPdfProductConfiguration,
  getMenuPdfSettings,
  MenuPdfSettings,
  saveMenuPdfCategoryConfiguration,
  saveMenuPdfProductConfiguration,
  saveMenuPdfSettings,
} from '../../../services/menuPdfSettingsService';
import { getActiveCategories } from '../../../services/categoryService';
import { getAllProducts } from '../../../services/products';
import { Category, Product } from '../../../types';
import { formatCompactCurrency } from '../../../Utils/currency';
import { withAlpha } from '../../../theme/brandStyles';

const DEFAULT_SETTINGS: MenuPdfSettings = {
  showDescriptions: true,
  showUnavailableProducts: true,
  showUpdatedDate: true,
  showLogo: true,
  qrEnabled: false,
  qrUrl: '',
  qrLabel: 'Escanea para ordenar',
};

type Action = 'preview' | 'download' | 'save' | null;

type ProductsByCategory = Record<string, Product[]>;
type BooleanMap = Record<string, boolean>;

export function AdminMenuPdf() {
  const { business, theme } = useBusiness();

  const [page, setPage] = useState('Diseño');
  const [notice, setNotice] = useState('');
  const [action, setAction] = useState<Action>(null);
  const [settings, setSettings] = useState<MenuPdfSettings>(DEFAULT_SETTINGS);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryVisibility, setCategoryVisibility] = useState<BooleanMap>({});
  const [productsByCategory, setProductsByCategory] = useState<ProductsByCategory>({});
  const [productImageVisibility, setProductImageVisibility] = useState<BooleanMap>({});
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewData, setPreviewData] = useState<MenuPdfPreviewData | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const isBusy = action !== null || isLoading || loadFailed;

  const selectedCategory = useMemo(
    () => categories.find(category => category.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const selectedProducts = selectedCategoryId
    ? productsByCategory[selectedCategoryId] ?? []
    : [];

  const load = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);
      setNotice('');
      setLoadFailed(false);

      const [
        loadedSettings,
        activeCategories,
        categoryOrder,
        allProducts,
        productConfiguration,
      ] = await Promise.all([
        getMenuPdfSettings(),
        getActiveCategories(),
        getMenuPdfCategoryOrder(),
        getAllProducts(),
        getMenuPdfProductConfiguration(),
      ]);

      const categoryPositions = new Map(
        categoryOrder.map(item => [item.categoryId, item.position]),
      );
      const visibility = new Map(
        categoryOrder.map(item => [item.categoryId, item.isVisible]),
      );

      const sortedCategories = activeCategories
        .filter(category => category.is_active === true)
        .sort((left, right) => {
          const leftPosition = categoryPositions.get(left.id);
          const rightPosition = categoryPositions.get(right.id);

          if (leftPosition !== undefined || rightPosition !== undefined) {
            return (
              (leftPosition ?? Number.MAX_SAFE_INTEGER) -
              (rightPosition ?? Number.MAX_SAFE_INTEGER)
            );
          }

          return left.name.localeCompare(right.name, 'es', {
            sensitivity: 'base',
          });
        });

      const productConfigMap = new Map(
        productConfiguration.map(item => [item.productId, item]),
      );

      const nextProductsByCategory: ProductsByCategory = {};
      const nextImageVisibility: BooleanMap = {};

      sortedCategories.forEach(category => {
        nextProductsByCategory[category.id] = allProducts
          .filter(
            product =>
              product.is_active === true &&
              product.category_id === category.id,
          )
          .sort((left, right) => {
            const leftPosition = productConfigMap.get(left.id)?.position;
            const rightPosition = productConfigMap.get(right.id)?.position;

            if (leftPosition !== undefined || rightPosition !== undefined) {
              return (
                (leftPosition ?? Number.MAX_SAFE_INTEGER) -
                (rightPosition ?? Number.MAX_SAFE_INTEGER)
              );
            }

            return left.name.localeCompare(right.name, 'es', {
              sensitivity: 'base',
            });
          });
      });

      allProducts.forEach(product => {
        nextImageVisibility[product.id] =
          !!product.image_url?.trim() &&
          productConfigMap.get(product.id)?.showImage !== false;
      });

      const nextCategoryVisibility = Object.fromEntries(
        sortedCategories.map(category => [
          category.id,
          visibility.get(category.id) !== false,
        ]),
      );

      setSettings(loadedSettings);
      setCategories(sortedCategories);
      setCategoryVisibility(nextCategoryVisibility);
      setProductsByCategory(nextProductsByCategory);
      setProductImageVisibility(nextImageVisibility);
      setSelectedCategoryId(current =>
        current && sortedCategories.some(category => category.id === current)
          ? current
          : sortedCategories[0]?.id ?? null,
      );
    } catch (error) {
      setLoadFailed(true);
      setNotice(error instanceof Error ? error.message : 'No se pudo cargar Menú PDF');
      Alert.alert(
        'No se pudo cargar Menú PDF',
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al cargar la configuración.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function patchSettings(patch: Partial<MenuPdfSettings>): void {
    setSettings(current => ({ ...current, ...patch }));
  }

  function moveCategory(index: number, direction: -1 | 1): void {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    setCategories(current => {
      const next = [...current];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }

  function moveProduct(categoryId: string, index: number, direction: -1 | 1): void {
    const currentProducts = productsByCategory[categoryId] ?? [];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= currentProducts.length) return;

    setProductsByCategory(current => {
      const nextProducts = [...(current[categoryId] ?? [])];
      [nextProducts[index], nextProducts[targetIndex]] = [
        nextProducts[targetIndex],
        nextProducts[index],
      ];
      return { ...current, [categoryId]: nextProducts };
    });
  }

  async function persistConfiguration(): Promise<void> {
    if (settings.qrEnabled && !settings.qrUrl.trim()) {
      throw new Error('Escribe la URL que debe abrir el código QR.');
    }

    await Promise.all([
      saveMenuPdfSettings(settings),
      saveMenuPdfCategoryConfiguration(
        categories.map((category, position) => ({
          categoryId: category.id,
          position,
          isVisible: categoryVisibility[category.id] !== false,
        })),
      ),
      saveMenuPdfProductConfiguration(
        categories.flatMap(category =>
          (productsByCategory[category.id] ?? []).map((product, position) => ({
            productId: product.id,
            categoryId: category.id,
            position,
            showImage:
              !!product.image_url?.trim() &&
              productImageVisibility[product.id] !== false,
          })),
        ),
      ),
    ]);
  }

  async function handleSave(): Promise<void> {
    if (isBusy) return;

    try {
      setAction('save');
      setNotice('');
      await persistConfiguration();
      setNotice('Configuración guardada.');
      Alert.alert(
        'Configuración guardada',
        'El siguiente PDF utilizará estos ajustes.',
      );
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'No se pudo guardar');
      Alert.alert(
        'No se pudo guardar',
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al guardar la configuración.',
      );
    } finally {
      setAction(null);
    }
  }

  async function runAction(nextAction: 'preview' | 'download'): Promise<void> {
    if (!business || isBusy) return;

    try {
      setNotice('');
      setAction(nextAction);
      await persistConfiguration();

      if (nextAction === 'preview') {
        const data = await getMenuPdfPreviewData();
        setPreviewData(data);
        setPreviewVisible(true);
      } else {
        await downloadMenuPdf(business);
      }
    } catch (error) {
      console.error('Error generando menú PDF:', error);
      setNotice(error instanceof Error ? error.message : 'No se pudo generar el menú');
      Alert.alert(
        'No se pudo generar el menú',
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al preparar el PDF.',
      );
    } finally {
      setAction(null);
    }
  }

  function renderToggle(
    label: string,
    description: string,
    value: boolean,
    onChange: (value: boolean) => void,
  ) {
    return (
      <View
        style={{
          minHeight: 58,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
          paddingVertical: 9,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ color: theme.text, fontSize: 12, fontWeight: '900' }}>
            {label}
          </Text>
          <Text
            style={{
              color: theme.textMuted,
              fontSize: 12,
              lineHeight: 14,
              marginTop: 2,
            }}
          >
            {description}
          </Text>
        </View>
        <Switch
          value={value}
          disabled={isBusy}
          onValueChange={onChange}
          trackColor={{ false: '#555555', true: theme.primary }}
        />
      </View>
    );
  }

  const panelStyle = {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 18,
    backgroundColor: theme.surface,
    padding: 16,
  } as const;

  return (
    <>
      <View style={{paddingVertical: 10, gap: 10}}>
        <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
          <Text style={{color: theme.text, fontSize: 22, fontWeight: '900'}}>Menú PDF</Text>
          <Text style={{color: theme.textMuted}}>{categories.filter(c => categoryVisibility[c.id] !== false).length} categorías visibles</Text>
        </View>
        <View style={{flexDirection: 'row', gap: 6, flexWrap: 'wrap'}}>
          {['Diseño', 'Categorías', 'Productos'].map(label => (
            <TouchableOpacity key={label} accessibilityRole="tab" accessibilityState={{selected: label === page}}
              onPress={() => setPage(label)} style={{flexGrow: 1, alignItems: 'center', padding: 12, borderRadius: 12,
                backgroundColor: page === label ? theme.primary : theme.surfaceAlt}}>
              <Text style={{color: page === label ? theme.onPrimary : theme.text, fontWeight: '800'}}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <ScrollView key={page} style={{flex: 1}} contentContainerStyle={{gap: 12, paddingBottom: 16}} keyboardShouldPersistTaps="handled">
        {loadFailed ? (
          <TouchableOpacity onPress={() => void load()} style={{padding: 16}}>
            <Text style={{color: theme.primary}}>Reintentar carga</Text>
          </TouchableOpacity>
        ) : isLoading ? (
          <View style={{ padding: 28, alignItems: 'center' }}>
            <ActivityIndicator color={theme.primary} />
          </View>
        ) : (
          <>
            {page === 'Diseño' && <View style={panelStyle}>
              <Text style={{ color: theme.text, fontSize: 15, fontWeight: '900', marginBottom: 8 }}>
                Contenido general
              </Text>
              {renderToggle(
                'Mostrar descripciones',
                'Incluye la descripción de cada producto debajo del precio.',
                settings.showDescriptions,
                value => patchSettings({ showDescriptions: value }),
              )}
              {renderToggle(
                'Mostrar productos agotados',
                'Los productos activos pero temporalmente no disponibles seguirán apareciendo.',
                settings.showUnavailableProducts,
                value => patchSettings({ showUnavailableProducts: value }),
              )}
              {renderToggle(
                'Mostrar fecha de actualización',
                'Agrega la fecha en la portada.',
                settings.showUpdatedDate,
                value => patchSettings({ showUpdatedDate: value }),
              )}
              {renderToggle(
                'Mostrar logo',
                'Usa el logo configurado del negocio en la portada.',
                settings.showLogo,
                value => patchSettings({ showLogo: value }),
              )}
              {renderToggle(
                'Mostrar código QR',
                'Agrega un QR en la portada para abrir el enlace configurado.',
                settings.qrEnabled,
                value => patchSettings({ qrEnabled: value }),
              )}

              {settings.qrEnabled ? (
                <View style={{ gap: 9, paddingTop: 12 }}>
                  {[['qrUrl', 'https://...'], ['qrLabel', 'Escanea para ordenar']].map(([key, placeholder]) => (
                    <TextInput
                      key={key}
                      value={key === 'qrUrl' ? settings.qrUrl : settings.qrLabel}
                      onChangeText={value =>
                        patchSettings(
                          key === 'qrUrl' ? { qrUrl: value } : { qrLabel: value },
                        )
                      }
                      placeholder={placeholder}
                      placeholderTextColor="#777777"
                      autoCapitalize={key === 'qrUrl' ? 'none' : 'sentences'}
                      autoCorrect={key !== 'qrUrl'}
                      maxLength={key === 'qrLabel' ? 70 : undefined}
                      style={{
                        minHeight: 48,
                        borderWidth: 1,
                        borderColor: theme.border,
                        borderRadius: 13,
                        backgroundColor: theme.background,
                        color: theme.text,
                        paddingHorizontal: 12,
                        fontSize: 12,
                      }}
                    />
                  ))}
                </View>
              ) : null}
            </View>}

            {page === 'Categorías' && <View style={{ ...panelStyle, gap: 10 }}>
              <Text style={{ color: theme.text, fontSize: 15, fontWeight: '900' }}>
                Categorías del PDF
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 12, lineHeight: 15 }}>
                Activa únicamente las categorías que quieres publicar y usa las flechas para definir su orden.
              </Text>

              {categories.map((category, index) => {
                const isSelected = category.id === selectedCategoryId;

                return (
                <View
                  key={category.id}
                  style={{
                    minHeight: 58,
                    borderWidth: isSelected ? 2 : 1,
                    borderColor: isSelected ? theme.primary : theme.border,
                    borderRadius: 14,
                    backgroundColor: isSelected
                      ? withAlpha(theme.primary, 0.10)
                      : theme.background,
                    paddingHorizontal: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    opacity: categoryVisibility[category.id] === false ? 0.58 : 1,
                  }}
                >
                  <Text style={{ width: 24, color: theme.textMuted, fontSize: 12, fontWeight: '800' }}>
                    {index + 1}
                  </Text>
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => { setSelectedCategoryId(category.id); setPage('Productos'); }}
                  >
                    <Text style={{color: theme.text, fontSize: 13, fontWeight: '800'}}>{category.name}</Text>
                    <Text style={{ color: theme.textMuted, fontSize: 11, marginTop: 2 }}>
                      {(productsByCategory[category.id] ?? []).length} productos · Editar
                    </Text>
                  </TouchableOpacity>
                  <Switch
                    value={categoryVisibility[category.id] !== false}
                    disabled={isBusy}
                    onValueChange={value =>
                      setCategoryVisibility(current => ({
                        ...current,
                        [category.id]: value,
                      }))
                    }
                    trackColor={{ false: '#555555', true: theme.primary }}
                  />
                  {([-1, 1] as const).map(direction => {
                    const disabled =
                      isBusy ||
                      (direction === -1 ? index === 0 : index === categories.length - 1);
                    return (
                      <TouchableOpacity
                        key={direction}
                        disabled={disabled}
                        onPress={() => moveCategory(index, direction)}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 11,
                          borderWidth: 1,
                          borderColor: theme.border,
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: disabled ? 0.35 : 1,
                        }}
                      >
                        <Text style={{ color: theme.text, fontSize: 14, fontWeight: '900' }}>
                          {direction === -1 ? '↑' : '↓'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                );
              })}
            </View>}

            {page === 'Productos' && <View style={{ ...panelStyle, gap: 10 }}>
              <Text style={{ color: theme.text, fontSize: 15, fontWeight: '900' }}>
                Productos {selectedCategory ? `· ${selectedCategory.name}` : ''}
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 12, lineHeight: 15 }}>
                {selectedCategory
                  ? `Editando ${selectedCategory.name}. Reordena sus productos y decide cuáles muestran fotografía.`
                  : 'Selecciona una categoría arriba para configurar sus productos.'}
              </Text>

              <ScrollView horizontal contentContainerStyle={{gap: 8}} keyboardShouldPersistTaps="handled">
                {categories.map(category => (
                  <TouchableOpacity key={category.id} onPress={() => setSelectedCategoryId(category.id)}
                    style={{borderWidth: 1, borderRadius: 14, padding: 12, borderColor: selectedCategoryId === category.id ? theme.primary : theme.border}}>
                    <Text style={{color: selectedCategoryId === category.id ? theme.primary : theme.text}}>{category.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              {selectedProducts.length === 0 ? (
                <Text style={{ color: theme.textMuted, fontSize: 11, paddingVertical: 12 }}>
                  Esta categoría no tiene productos activos.
                </Text>
              ) : (
                selectedProducts.map((product, index) => {
                  const hasImage = !!product.image_url?.trim();
                  return (
                    <View
                      key={product.id}
                      style={{
                        minHeight: 68,
                        borderWidth: 1,
                        borderColor: theme.border,
                        borderRadius: 14,
                        backgroundColor: theme.background,
                        padding: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 9,
                      }}
                    >
                      {hasImage ? (
                        <Image
                          source={{ uri: product.image_url as string }}
                          style={{ width: 48, height: 48, borderRadius: 11, backgroundColor: theme.surfaceAlt }}
                          resizeMode="cover"
                        />
                      ) : (
                        <View
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 11,
                            borderWidth: 1,
                            borderColor: theme.border,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Text style={{ color: theme.textMuted, fontSize: 9 }}>Sin foto</Text>
                        </View>
                      )}

                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text numberOfLines={1} style={{ color: theme.text, fontSize: 12, fontWeight: '900' }}>
                          {index + 1}. {product.name}
                        </Text>
                        <Text style={{ color: theme.textMuted, fontSize: 11, marginTop: 3 }}>
                          Imagen en PDF
                        </Text>
                      </View>

                      <Switch
                        value={hasImage && productImageVisibility[product.id] !== false}
                        disabled={isBusy || !hasImage}
                        onValueChange={value =>
                          setProductImageVisibility(current => ({
                            ...current,
                            [product.id]: value,
                          }))
                        }
                        trackColor={{ false: '#555555', true: theme.primary }}
                      />

                      {([-1, 1] as const).map(direction => {
                        const disabled =
                          isBusy ||
                          (direction === -1
                            ? index === 0
                            : index === selectedProducts.length - 1);
                        return (
                          <TouchableOpacity
                            key={direction}
                            disabled={disabled}
                            onPress={() =>
                              selectedCategoryId &&
                              moveProduct(selectedCategoryId, index, direction)
                            }
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 11,
                              borderWidth: 1,
                              borderColor: theme.border,
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: disabled ? 0.35 : 1,
                            }}
                          >
                            <Text style={{ color: theme.text, fontSize: 14, fontWeight: '900' }}>
                              {direction === -1 ? '↑' : '↓'}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  );
                })
              )}
            </View>}
          </>
        )}
      </ScrollView>
      {!!notice && <Text accessibilityRole="alert" style={{color: theme.text, paddingVertical: 6}}>{notice}</Text>}
      <Text style={{color: theme.textMuted, fontSize: 12}}>Vista previa y descarga guardan tus cambios.</Text>
      <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingVertical: 10}}>
        {(['save', 'preview', 'download'] as const).map(key => (
          <TouchableOpacity key={key} disabled={isBusy || !business}
            onPress={() => key === 'save' ? void handleSave() : void runAction(key)}
            style={{flexGrow: 1, minHeight: 46, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10,
              borderRadius: 14, backgroundColor: key === 'download' ? theme.primary : theme.surfaceAlt}}>
            {action === key ? <ActivityIndicator color={key === 'download' ? theme.onPrimary : theme.primary} /> :
              <Text style={{color: key === 'download' ? theme.onPrimary : theme.text, fontWeight: '800'}}>
                {key === 'save' ? 'Guardar' : key === 'preview' ? 'Vista previa' : 'Descargar'}
              </Text>}
          </TouchableOpacity>
        ))}
      </View>

      <Modal
        visible={previewVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setPreviewVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: theme.background }}>
          <View
            style={{
              minHeight: 64,
              paddingHorizontal: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              borderBottomWidth: 1,
              borderBottomColor: theme.border,
              backgroundColor: theme.surface,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '900' }}>
                Vista previa del menú PDF
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 12, marginTop: 2 }}>
                Representación interna del contenido y orden que se generará.
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setPreviewVisible(false)}
              style={{
                width: 42,
                height: 42,
                borderWidth: 1,
                borderColor: theme.border,
                borderRadius: 13,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 40, gap: 14 }}>
            <View
              style={{
                width: '100%',
                maxWidth: 760,
                alignSelf: 'center',
                borderWidth: 1,
                borderColor: theme.primary,
                borderRadius: 18,
                padding: 20,
                backgroundColor: business?.identity.secondaryColor || '#101010',
              }}
            >
              <Text style={{ color: theme.primary, fontSize: 26, fontWeight: '900' }}>
                {business?.identity.businessName ?? 'Menú'}
              </Text>
              <Text style={{ color: '#B9B9B9', fontSize: 12, marginTop: 5 }}>
                Vista previa del contenido del PDF
              </Text>
            </View>

            {previewData?.categories.map(category => (
              <View
                key={category.id}
                style={{
                  width: '100%',
                  maxWidth: 760,
                  alignSelf: 'center',
                  borderWidth: 1,
                  borderColor: theme.border,
                  borderRadius: 18,
                  padding: 16,
                  backgroundColor: theme.surface,
                  gap: 10,
                }}
              >
                <Text style={{ color: theme.primary, fontSize: 20, fontWeight: '900' }}>
                  {category.name.toUpperCase()}
                </Text>
                {category.description ? (
                  <Text style={{ color: theme.textMuted, fontSize: 12, lineHeight: 15 }}>
                    {category.description}
                  </Text>
                ) : null}

                {category.products.map(product => (
                  <View
                    key={product.id}
                    style={{
                      flexDirection: 'row',
                      gap: 12,
                      paddingVertical: 11,
                      borderTopWidth: 1,
                      borderTopColor: theme.border,
                    }}
                  >
                    {product.showImage && product.imageUrl ? (
                      <Image
                        source={{ uri: product.imageUrl }}
                        style={{ width: 76, height: 66, borderRadius: 12, backgroundColor: theme.surfaceAlt }}
                        resizeMode="cover"
                      />
                    ) : null}
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <View style={{ flexDirection: 'row', gap: 10, justifyContent: 'space-between' }}>
                        <Text style={{ color: theme.text, fontSize: 13, fontWeight: '900', flex: 1 }}>
                          {product.name}
                        </Text>
                        <Text style={{ color: theme.primary, fontSize: 12, fontWeight: '900' }}>
                          {formatCompactCurrency(
                            product.price,
                            business?.identity.currencyCode ?? 'MXN',
                          )}
                        </Text>
                      </View>
                      {product.description ? (
                        <Text style={{ color: theme.textMuted, fontSize: 12, lineHeight: 14, marginTop: 4 }}>
                          {product.description}
                        </Text>
                      ) : null}
                      {product.shortOptionGroups.map(group => (
                        <Text
                          key={`${product.id}-${group.name}`}
                          style={{ color: theme.textMuted, fontSize: 8.5, lineHeight: 13, marginTop: 3 }}
                        >
                          {group.name}: {group.options.join(', ')}
                        </Text>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}
