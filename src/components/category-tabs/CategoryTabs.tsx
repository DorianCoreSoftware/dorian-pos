import { useBusiness } from '../../context/BusinessContext';

import React, { useRef } from 'react';
import { Text } from '../../context/AppZoom';
import { StyleSheet, ScrollView, TouchableOpacity, View, LayoutChangeEvent } from 'react-native';
import { Category } from '../../types';
import {
  styles,
  setBrandPrimaryColor,
} from './CategoryTabs.styles';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { CategoryTabsProps } from '../../types/category-tabs/category-tabs-props';

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const { theme: businessTheme } = useBusiness();
    setBrandPrimaryColor(businessTheme.primary);

  const {
    isPhone,
  } = useResponsiveLayout();

  const scrollRef =
    useRef<ScrollView | null>(
      null,
    );

  const categoryLayouts =
    useRef<
      Record<
        string,
        {
          x: number;
          width: number;
        }
      >
    >({});

  const containerWidth =
    useRef(0);

  const handleContainerLayout = (
    event: LayoutChangeEvent,
  ): void => {
    containerWidth.current =
      event.nativeEvent.layout.width;
  };

  const handleCategoryLayout = (
    id: string,
    event: LayoutChangeEvent,
  ): void => {
    const {
      x,
      width,
    } =
      event.nativeEvent.layout;

    categoryLayouts.current[
      id
    ] = {
      x,
      width,
    };
  };

  const scrollToCategory = (
    id: string,
  ): void => {
    const layout =
      categoryLayouts.current[
      id
      ];

    if (!layout) {
      return;
    }

    const targetX =
      Math.max(
        0,
        layout.x -
        containerWidth.current /
        2 +
        layout.width / 2,
      );

    scrollRef.current?.scrollTo({
      x: targetX,
      animated: true,
    });
  };

  const handleSelectCategory = (
    id: string,
  ): void => {
    onSelectCategory(
      id,
    );

    requestAnimationFrame(
      () => {
        scrollToCategory(
          id,
        );
      },
    );
  };
  return (
    <View
      style={[
        styles.container,

        isPhone &&
        styles.containerPhone,
      ]}
      onLayout={
        handleContainerLayout
      }
    >
      <ScrollView
        ref={
          scrollRef
        }
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        contentContainerStyle={[
          styles.categoriesBar,

          isPhone &&
          styles.categoriesBarPhone,
        ]}
      >
        {categories.map(
          (cat) => {
            const activa =
              cat.id ===
              selectedCategory;

            return (
              <TouchableOpacity
                key={
                  cat.id
                }
                onLayout={(
                  event,
                ) =>
                  handleCategoryLayout(
                    cat.id,
                    event,
                  )
                }
                style={[
                  styles.categoryButton,

                  isPhone &&
                  styles.categoryButtonPhone,

                  activa &&
                  styles.categoryButtonActive,
                ]}
                onPress={() =>
                  handleSelectCategory(
                    cat.id,
                  )
                }
                accessibilityRole="button"
                accessibilityState={{
                  selected:
                    activa,
                }}
                accessibilityLabel={
                  `Categoría ${cat.name}`
                }
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.categoryButtonText,

                    isPhone &&
                    styles.categoryButtonTextPhone,

                    activa &&
                    styles.categoryButtonTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          },
        )}
      </ScrollView>
    </View>
  );
};