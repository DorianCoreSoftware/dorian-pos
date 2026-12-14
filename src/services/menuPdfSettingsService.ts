import {
  supabase,
} from './supabase';

import {
  Category,
} from '../types';

import {
  getActiveCategories,
} from './categoryService';

export interface MenuPdfSettings {
  showDescriptions: boolean;
  showUnavailableProducts: boolean;
  showUpdatedDate: boolean;
  showLogo: boolean;
  qrEnabled: boolean;
  qrUrl: string;
  qrLabel: string;
}

export interface MenuPdfCategoryOrderItem {
  categoryId: string;
  position: number;
  isVisible: boolean;
}

export interface MenuPdfProductOrderItem {
  productId: string;
  categoryId: string;
  position: number;
  showImage: boolean;
}

interface MenuPdfSettingsRow {
  show_descriptions: boolean | null;
  show_unavailable_products: boolean | null;
  show_updated_date: boolean | null;
  show_logo: boolean | null;
  qr_enabled: boolean | null;
  qr_url: string | null;
  qr_label: string | null;
}

interface MenuPdfCategoryOrderRow {
  category_id: string;
  position: number;
  is_visible: boolean | null;
}

interface MenuPdfProductOrderRow {
  product_id: string;
  category_id: string;
  position: number;
  show_image: boolean | null;
}

const DEFAULT_SETTINGS:
  MenuPdfSettings = {
    showDescriptions: true,
    showUnavailableProducts: true,
    showUpdatedDate: true,
    showLogo: true,
    qrEnabled: false,
    qrUrl: '',
    qrLabel: 'Escanea para ordenar',
  };

export async function getMenuPdfSettings():
  Promise<MenuPdfSettings> {
  const {
    data,
    error,
  } =
    await supabase
      .from(
        'menu_pdf_settings',
      )
      .select(`
        show_descriptions,
        show_unavailable_products,
        show_updated_date,
        show_logo,
        qr_enabled,
        qr_url,
        qr_label
      `)
      .eq(
        'id',
        1,
      )
      .maybeSingle();

  if (error) {
    throw new Error(
      `No se pudo cargar la configuración del menú PDF: ${error.message}`,
    );
  }

  const row =
    data as
      | MenuPdfSettingsRow
      | null;

  if (!row) {
    return {
      ...DEFAULT_SETTINGS,
    };
  }

  return {
    showDescriptions:
      row.show_descriptions !==
      false,

    showUnavailableProducts:
      row.show_unavailable_products !==
      false,

    showUpdatedDate:
      row.show_updated_date !==
      false,

    showLogo:
      row.show_logo !==
      false,

    qrEnabled:
      row.qr_enabled ===
      true,

    qrUrl:
      row.qr_url?.trim() ??
      '',

    qrLabel:
      row.qr_label?.trim() ||
      DEFAULT_SETTINGS.qrLabel,
  };
}

export async function saveMenuPdfSettings(
  settings:
    MenuPdfSettings,
): Promise<void> {
  const {
    error,
  } =
    await supabase
      .from(
        'menu_pdf_settings',
      )
      .upsert(
        {
          id:
            1,

          show_descriptions:
            settings.showDescriptions,

          show_unavailable_products:
            settings.showUnavailableProducts,

          show_updated_date:
            settings.showUpdatedDate,

          show_logo:
            settings.showLogo,

          qr_enabled:
            settings.qrEnabled,

          qr_url:
            settings.qrUrl.trim() ||
            null,

          qr_label:
            settings.qrLabel.trim() ||
            DEFAULT_SETTINGS.qrLabel,

          updated_at:
            new Date().toISOString(),
        },
        {
          onConflict:
            'id',
        },
      );

  if (error) {
    throw new Error(
      `No se pudo guardar la configuración del menú PDF: ${error.message}`,
    );
  }
}

export async function getMenuPdfCategoryOrder():
  Promise<
    MenuPdfCategoryOrderItem[]
  > {
  const {
    data,
    error,
  } =
    await supabase
      .from(
        'menu_pdf_category_order',
      )
      .select(
        'category_id, position, is_visible',
      )
      .order(
        'position',
        {
          ascending:
            true,
        },
      );

  if (error) {
    throw new Error(
      `No se pudo cargar el orden de categorías del menú PDF: ${error.message}`,
    );
  }

  return (
    (
      data ??
      []
    ) as MenuPdfCategoryOrderRow[]
  ).map(
    row => ({
      categoryId:
        row.category_id,

      position:
        row.position,

      isVisible:
        row.is_visible !== false,
    }),
  );
}

export async function saveMenuPdfCategoryOrder(
  categoryIds:
    string[],
): Promise<void> {
  return saveMenuPdfCategoryConfiguration(
    categoryIds.map(
      (categoryId, position) => ({
        categoryId,
        position,
        isVisible: true,
      }),
    ),
  );
}

export async function saveMenuPdfCategoryConfiguration(
  items:
    MenuPdfCategoryOrderItem[],
): Promise<void> {
  const uniqueItems =
    Array.from(
      new Map(
        items.map(
          item => [
            item.categoryId,
            item,
          ],
        ),
      ).values(),
    );

  const { error: deleteError } =
    await supabase
      .from('menu_pdf_category_order')
      .delete()
      .neq('position', -999999);

  if (deleteError) {
    throw new Error(
      `No se pudo actualizar el orden del menú PDF: ${deleteError.message}`,
    );
  }

  if (uniqueItems.length === 0) return;

  const { error } =
    await supabase
      .from('menu_pdf_category_order')
      .insert(
        uniqueItems.map(
          (item, index) => ({
            category_id: item.categoryId,
            position: item.position ?? index,
            is_visible: item.isVisible !== false,
          }),
        ),
      );

  if (error) {
    throw new Error(
      `No se pudo guardar el orden del menú PDF: ${error.message}`,
    );
  }
}

export async function getMenuPdfProductConfiguration():
  Promise<MenuPdfProductOrderItem[]> {
  const { data, error } =
    await supabase
      .from('menu_pdf_product_order')
      .select('product_id, category_id, position, show_image')
      .order('category_id', { ascending: true })
      .order('position', { ascending: true });

  if (error) {
    throw new Error(
      `No se pudo cargar la configuración de productos del menú PDF: ${error.message}`,
    );
  }

  return ((data ?? []) as MenuPdfProductOrderRow[]).map(
    row => ({
      productId: row.product_id,
      categoryId: row.category_id,
      position: row.position,
      showImage: row.show_image !== false,
    }),
  );
}

export async function saveMenuPdfProductConfiguration(
  items:
    MenuPdfProductOrderItem[],
): Promise<void> {
  const uniqueItems = Array.from(
    new Map(
      items.map(item => [item.productId, item]),
    ).values(),
  );

  const { error: deleteError } =
    await supabase
      .from('menu_pdf_product_order')
      .delete()
      .neq('position', -999999);

  if (deleteError) {
    throw new Error(
      `No se pudo actualizar el orden de productos del menú PDF: ${deleteError.message}`,
    );
  }

  if (uniqueItems.length === 0) return;

  const { error } =
    await supabase
      .from('menu_pdf_product_order')
      .insert(
        uniqueItems.map(item => ({
          product_id: item.productId,
          category_id: item.categoryId,
          position: item.position,
          show_image: item.showImage !== false,
        })),
      );

  if (error) {
    throw new Error(
      `No se pudo guardar la configuración de productos del menú PDF: ${error.message}`,
    );
  }
}

export async function getOrderedMenuPdfCategories():
  Promise<Category[]> {
  const [
    categories,
    order,
  ] =
    await Promise.all([
      getActiveCategories(),
      getMenuPdfCategoryOrder(),
    ]);

  const positions =
    new Map(
      order.map(
        item => [
          item.categoryId,
          item.position,
        ],
      ),
    );

  const visibility =
    new Map(
      order.map(
        item => [
          item.categoryId,
          item.isVisible,
        ],
      ),
    );

  return categories
    .filter(
      category =>
        category.is_active === true &&
        visibility.get(category.id) !== false,
    )
    .sort(
      (
        left,
        right,
      ) => {
        const leftPosition =
          positions.get(
            left.id,
          );

        const rightPosition =
          positions.get(
            right.id,
          );

        if (
          leftPosition !==
            undefined ||
          rightPosition !==
            undefined
        ) {
          return (
            (
              leftPosition ??
              Number.MAX_SAFE_INTEGER
            ) -
            (
              rightPosition ??
              Number.MAX_SAFE_INTEGER
            )
          );
        }

        return left.name.localeCompare(
          right.name,
          'es',
          {
            sensitivity:
              'base',
          },
        );
      },
    );
}
