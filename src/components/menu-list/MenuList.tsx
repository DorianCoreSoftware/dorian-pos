import { useBusiness } from '../../context/BusinessContext';

import React, {
  useMemo,
  useState,
} from 'react';

import { Text } from '../../context/AppZoom';
import {
  FlatList,
  Image,
  LayoutChangeEvent,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';

import { Product } from '../../types';
import {
  styles,
  setBrandPrimaryColor,
} from './MenuList.styles';
import { useCurrency } from '../../hooks/useCurrency';

export type MenuViewMode =
  | 'large'
  | 'medium'
  | 'compact'
  | 'list';

interface MenuListProps {
  products: Product[];

  onProductPress: (
    product: Product,
  ) => void;

  onRefreshMenu?:
  () => void | Promise<void>;
}

const VIEW_OPTIONS: Array<{
  mode: MenuViewMode;
  icon: string;
  label: string;
}> = [
    {
      mode: 'large',
      icon: '▦',
      label: 'Grandes',
    },
    {
      mode: 'medium',
      icon: '▦',
      label: 'Medianos',
    },
    {
      mode: 'compact',
      icon: '▦',
      label: 'Compactos',
    },
    {
      mode: 'list',
      icon: '☰',
      label: 'Lista',
    },
  ];

const GRID_GAP = 12;
const GRID_HORIZONTAL_PADDING = 16;

export const MenuList: React.FC<
  MenuListProps
> = ({
  products,
  onProductPress,
  onRefreshMenu,
}) => {
  const { theme: businessTheme } = useBusiness();
  setBrandPrimaryColor(businessTheme.primary);

  const {
    formatCurrency,
  } = useCurrency();

  const [
    viewMode,
    setViewMode,
  ] = useState<MenuViewMode>(
    'compact',
  );

  const [
    availableWidth,
    setAvailableWidth,
  ] = useState(0);

  const visibleProducts =
    useMemo(
      () =>
        products.filter(
          (product) =>
            product.is_active !==
            false,
        ),
      [products],
    );

  const layoutWidth =
    availableWidth > 0
      ? availableWidth
      : 820;

  const numColumns =
    getColumnsByView(
      viewMode,
      layoutWidth,
    );

  const isList =
    viewMode === 'list';

  const isNarrow =
    layoutWidth < 650;

  const cardWidth =
    isList
      ? undefined
      : Math.max(
        132,
        (
          layoutWidth -
          GRID_HORIZONTAL_PADDING * 2 -
          GRID_GAP *
          (numColumns - 1)
        ) /
        numColumns,
      );

  const handleLayout = (
    event: LayoutChangeEvent,
  ): void => {
    const nextWidth =
      Math.round(
        event.nativeEvent.layout.width,
      );

    if (
      nextWidth > 0 &&
      nextWidth !== availableWidth
    ) {
      setAvailableWidth(nextWidth);
    }
  };

  return (
    <View
      style={styles.container}
      onLayout={handleLayout}
    >
      <View
        style={[
          styles.viewToolbar,
          isNarrow &&
          styles.viewToolbarNarrow,
        ]}
      >
        <View
          style={
            styles.viewToolbarHeading
          }
        >
          <Text
            style={
              styles.viewToolbarLabel
            }
          >
            VISTA DEL MENÚ
          </Text>

          {!isNarrow ? (
            <Text
              style={
                styles.viewToolbarHint
              }
            >
              Elige cómo visualizar los productos
            </Text>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          style={[
            styles.viewButtonsScroll,
            isNarrow &&
              styles.viewButtonsScrollNarrow,
          ]}
          contentContainerStyle={
            styles.viewButtons
          }
        >
          {VIEW_OPTIONS.map(
            (option) => {
              const isSelected =
                viewMode ===
                option.mode;

              return (
                <TouchableOpacity
                  key={
                    option.mode
                  }
                  style={[
                    styles.viewButton,
                    isSelected &&
                    styles.viewButtonSelected,
                  ]}
                  activeOpacity={0.75}
                  onPress={() =>
                    setViewMode(
                      option.mode,
                    )
                  }
                  accessibilityRole="button"
                  accessibilityState={{
                    selected:
                      isSelected,
                  }}
                  accessibilityLabel={
                    `Vista ${option.label}`
                  }
                >
                  <Text
                    style={[
                      styles.viewButtonIcon,
                      isSelected &&
                      styles.viewButtonIconSelected,
                    ]}
                  >
                    {option.icon}
                  </Text>

                  <Text
                    style={[
                      styles.viewButtonText,
                      isSelected &&
                      styles.viewButtonTextSelected,
                    ]}
                    numberOfLines={1}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            },
          )}
        </ScrollView>
      </View>

      <FlatList
        key={`${viewMode}-${numColumns}`}
        data={visibleProducts}
        keyExtractor={
          (item) => item.id
        }
        numColumns={numColumns}
        columnWrapperStyle={
          numColumns > 1
            ? styles.gridRow
            : undefined
        }
        contentContainerStyle={
          styles.menuList
        }
        refreshing={false}
        onRefresh={
          onRefreshMenu
            ? () => {
              void onRefreshMenu();
            }
            : undefined
        }
        ListEmptyComponent={
          <View
            style={
              styles.emptyState
            }
          >
            <Text
              style={
                styles.emptyStateTitle
              }
            >
              No hay productos en esta categoría
            </Text>
            <Text
              style={
                styles.emptyStateText
              }
            >
              Prueba otra categoría o actualiza el menú.
            </Text>
          </View>
        }
        renderItem={({
          item,
        }) => (
          <TouchableOpacity
            style={[
              styles.productCard,
              isList
                ? styles.productCardList
                : {
                  width:
                    cardWidth,
                },
              viewMode === 'large' &&
              styles.productCardLarge,
              viewMode === 'medium' &&
              styles.productCardMedium,
              viewMode === 'compact' &&
              styles.productCardCompact,
            ]}
            activeOpacity={0.78}
            onPress={() =>
              onProductPress(item)
            }
          >
            <ProductImage
              item={item}
              viewMode={viewMode}
            />

            <View
              style={[
                styles.cardInfo,
                isList &&
                styles.cardInfoList,
              ]}
            >
              <Text
                style={[
                  styles.productName,
                  viewMode === 'medium' &&
                  styles.productNameMedium,
                  viewMode === 'compact' &&
                  styles.productNameCompact,
                ]}
                numberOfLines={
                  isList
                    ? 2
                    : viewMode === 'compact'
                      ? 2
                      : 3
                }
              >
                {item.name}
              </Text>

              <Text
                style={[
                  styles.productDescription,
                  viewMode === 'medium' &&
                  styles.productDescriptionMedium,
                  viewMode === 'compact' &&
                  styles.productDescriptionCompact,
                ]}
                numberOfLines={2}
              >
                {item.description ||
                  'Producto del menú.'}
              </Text>

              {isList ? (
                <View
                  style={
                    styles.listPriceRow
                  }
                >
                  <Text
                    style={
                      styles.productPrice
                    }
                  >
                    {formatCurrency(
                      Number(
                        item.price,
                      ),
                    )}
                  </Text>

                  <View
                    style={
                      styles.addButton
                    }
                  >
                    <Text
                      style={
                        styles.addButtonText
                      }
                    >
                      +
                    </Text>
                  </View>
                </View>
              ) : null}
            </View>

            {!isList ? (
              <View
                style={
                  styles.cardPriceRow
                }
              >
                <View
                  style={
                    styles.priceContainer
                  }
                >
                  <Text
                    style={[
                      styles.productPrice,
                      viewMode === 'compact' &&
                      styles.productPriceCompact,
                    ]}
                  >
                    {formatCurrency(
                      Number(
                        item.price,
                      ),
                    )}
                  </Text>
                </View>

                <View
                  style={[
                    styles.addButton,
                    viewMode === 'compact' &&
                    styles.addButtonCompact,
                  ]}
                >
                  <Text
                    style={[
                      styles.addButtonText,
                      viewMode === 'compact' &&
                      styles.addButtonTextCompact,
                    ]}
                  >
                    +
                  </Text>
                </View>
              </View>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

function ProductImage({
  item,
  viewMode,
}: {
  item: Product;
  viewMode: MenuViewMode;
}) {
  const isList =
    viewMode === 'list';

  const imageStyle = [
    styles.productImage,
    viewMode === 'medium' &&
    styles.productImageMedium,
    viewMode === 'compact' &&
    styles.productImageCompact,
    isList &&
    styles.productImageList,
  ];

  if (item.image_url) {
    return (
      <Image
        source={{
          uri: item.image_url,
        }}
        style={imageStyle}
        resizeMode="cover"
      />
    );
  }

  return (
    <View
      style={[
        styles.productImagePlaceholder,
        viewMode === 'medium' &&
        styles.productImageMedium,
        viewMode === 'compact' &&
        styles.productImageCompact,
        isList &&
        styles.productImageList,
      ]}
    >
      <Text
        style={[
          styles.productImagePlaceholderText,
          viewMode === 'compact' &&
          styles.productImagePlaceholderTextCompact,
          isList &&
          styles.productImagePlaceholderTextList,
        ]}
      >
        🍔
      </Text>
    </View>
  );
}

function getColumnsByView(
  viewMode: MenuViewMode,
  width: number,
): number {
  if (viewMode === 'list') {
    return 1;
  }

  if (width < 430) {
    return viewMode === 'large'
      ? 1
      : 2;
  }

  if (width < 650) {
    if (viewMode === 'large') {
      return 1;
    }

    return viewMode === 'compact'
      ? 3
      : 2;
  }

  if (width < 900) {
    if (viewMode === 'large') {
      return 2;
    }

    return viewMode === 'compact'
      ? 4
      : 3;
  }

  switch (viewMode) {
    case 'medium':
      return 3;
    case 'compact':
      return 4;
    case 'large':
    default:
      return 2;
  }
}
