import {
  supabase,
} from '../services/supabase';

import {
  Category,
  Product,
} from '../types';

export interface UpdateProductData {
  name: string;
  description: string | null;
  menuNote: string | null;
  price: number;
}

export interface AdminUpdateProductData {
  name: string;
  description: string | null;
  menuNote: string | null;
  price: number;
  categoryId: string;
  isAvailable: boolean;
  imageUrl?: string | null;
  allowsOilFryer: boolean;
  allowsAirFryer: boolean;
  airFryerExtraMinutes: number;
  maxExtraItems: number;
}

export interface CreateProductData {
  name: string;
  description: string | null;
  menuNote: string | null;
  price: number;
  categoryId: string;
  allowsOilFryer: boolean;
  allowsAirFryer: boolean;
  airFryerExtraMinutes: number;
  maxExtraItems: number;
}

export async function fetchCategories(): Promise<
  Category[]
> {
  const {
    data,
    error,
  } = await supabase
    .from('categories')
    .select(`
      id,
      name,
      description,
      created_at
    `)
    .order(
      'created_at',
      {
        ascending: true,
      },
    );

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return (
    data ?? []
  ) as Category[];
}

export async function fetchActiveProducts(): Promise<
  Product[]
> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .select('*')
    .eq(
      'is_available',
      true,
    )
    .eq(
      'is_active',
      true,
    );

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return (
    data ?? []
  ) as Product[];
}

export async function fetchAllProducts(): Promise<
  Product[]
> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .select('*')
    .order(
      'name',
      {
        ascending: true,
      },
    );

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return (
    data ?? []
  ) as Product[];
}

export async function insertProduct(
  productData:
    CreateProductData,
): Promise<Product> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .insert({
      name:
        productData.name,

      description:
        productData.description,

      menu_note:
        productData.menuNote,

      price:
        productData.price,

      category_id:
        productData.categoryId,

      is_active:
        true,

      is_available:
        true,

      allows_oil_fryer:
        productData.allowsOilFryer,

      allows_air_fryer:
        productData.allowsAirFryer,

      air_fryer_extra_minutes:
        productData.airFryerExtraMinutes,

      max_extra_items:
        productData.maxExtraItems,
    })
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}

export async function updateProductById(
  productId: string,
  productData:
    UpdateProductData,
): Promise<Product> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .update({
      name:
        productData.name,

      description:
        productData.description,

      menu_note:
        productData.menuNote,

      price:
        productData.price,
    })
    .eq(
      'id',
      productId,
    )
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}

export async function adminUpdateProductById(
  productId: string,
  productData:
    AdminUpdateProductData,
): Promise<Product> {
  const updateData: {
    name: string;
    description: string | null;
    menu_note: string | null;
    price: number;
    category_id: string;
    is_available: boolean;
    image_url?: string | null;
    allows_oil_fryer: boolean;
    allows_air_fryer: boolean;
    air_fryer_extra_minutes: number;
    max_extra_items: number;
  } = {
    name:
      productData.name,

    description:
      productData.description,

    menu_note:
      productData.menuNote,

    price:
      productData.price,

    category_id:
      productData.categoryId,

    is_available:
      productData.isAvailable,

    allows_oil_fryer:
      productData.allowsOilFryer,

    allows_air_fryer:
      productData.allowsAirFryer,

    air_fryer_extra_minutes:
      productData.airFryerExtraMinutes,

    max_extra_items:
      productData.maxExtraItems,
  };

  if (
    productData.imageUrl !==
    undefined
  ) {
    updateData.image_url =
      productData.imageUrl;
  }

  const {
    data,
    error,
  } = await supabase
    .from('products')
    .update(
      updateData,
    )
    .eq(
      'id',
      productId,
    )
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}

export async function updateProductImageById(
  productId: string,
  imageUrl:
    string | null,
): Promise<Product> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .update({
      image_url:
        imageUrl,
    })
    .eq(
      'id',
      productId,
    )
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}

export async function setProductActiveById(
  productId: string,
  isActive: boolean,
): Promise<Product> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .update({
      is_active:
        isActive,
    })
    .eq(
      'id',
      productId,
    )
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}

export async function deactivateProductById(
  productId: string,
): Promise<Product> {
  return setProductActiveById(
    productId,
    false,
  );
}

export async function updateProductPriceById(
  productId: string,
  newPrice: number,
): Promise<Product> {
  const {
    data,
    error,
  } = await supabase
    .from('products')
    .update({
      price:
        newPrice,
    })
    .eq(
      'id',
      productId,
    )
    .select()
    .single();

  if (error) {
    throw new Error(
      error.message,
    );
  }

  return data as Product;
}
