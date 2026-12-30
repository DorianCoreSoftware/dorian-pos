import React from 'react';

import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import styles, {
  setBrandPrimaryColor,
} from './WebCategoryTabs.styles';
import { useBusiness } from '../../../context/BusinessContext';
import { Category } from '../../../types';


interface WebCategoryTabsProps {
  categories: Category[];

  selectedCategoryId:
    string | null;

  onSelectCategory:
    (categoryId: string) => void;
}

export default function WebCategoryTabs({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: WebCategoryTabsProps) {
  const {
    theme,
  } = useBusiness();

  setBrandPrimaryColor(
    theme.primary,
  );

  return (
    <View
      style={[styles.wrapper, { backgroundColor: theme.background, borderBottomColor: theme.border }]}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={
          styles.scroll
        }
        contentContainerStyle={
          styles.content
        }
      >
        {categories.map(
          (category) => {
            const selected =
              category.id ===
              selectedCategoryId;

            return (
              <Pressable accessibilityRole="tab" accessibilityState={{ selected }}
                key={
                  category.id
                }
                onPress={() =>
                  onSelectCategory(
                    category.id,
                  )
                }
                style={({ pressed }) => [
                  styles.tab, { minHeight: 44, justifyContent: 'center', backgroundColor: theme.surface, borderColor: theme.border },

                  selected &&
                    styles.tabSelected,

                  pressed &&
                    styles.tabPressed,
                ]}
              >
                <Text
                  style={[
                    styles.tabText,

                    { color: selected ? theme.onPrimary : theme.text },
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            );
          },
        )}
      </ScrollView>
    </View>
  );
}