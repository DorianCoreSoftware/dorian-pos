import {
  createModifier,
  createModifierGroup,
  getAllModifiers,
  getModifierGroups,
  setModifierAvailable,
  updateModifier,
  updateModifierGroup,
} from './modifierService';

export const PRODUCT_PRESENTATION_GROUP_PREFIX =
  'product_presentation_';

export interface ProductPresentationOptionForm {
  id: string | null;
  clientId: string;
  name: string;
  extraPrice: string;
  isAvailable: boolean;
}

export interface ProductPresentationForm {
  enabled: boolean;
  groupId: string | null;
  options: ProductPresentationOptionForm[];
}

export interface SavedProductPresentation {
  groupId: string | null;
  modifierIds: string[];
}

export function createEmptyProductPresentationForm(): ProductPresentationForm {
  return {
    enabled: false,
    groupId: null,
    options: [
      createPresentationOption('Regular', '0', 0),
      createPresentationOption('Grande', '0', 1),
      createPresentationOption('Jumbo', '0', 2),
    ],
  };
}

export function createPresentationOption(
  name = '',
  extraPrice = '0',
  index = 0,
): ProductPresentationOptionForm {
  return {
    id: null,
    clientId: `presentation-new-${index}-${Date.now()}`,
    name,
    extraPrice,
    isAvailable: true,
  };
}

export function getProductPresentationGroupCode(
  productId: string,
): string {
  return `${PRODUCT_PRESENTATION_GROUP_PREFIX}${productId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')}`;
}

export function isProductPresentationGroupCode(
  code?: string | null,
): boolean {
  return Boolean(
    code?.startsWith(
      PRODUCT_PRESENTATION_GROUP_PREFIX,
    ),
  );
}

export async function getProductPresentationForm(
  productId: string,
): Promise<ProductPresentationForm> {
  const code =
    getProductPresentationGroupCode(
      productId,
    );

  const [groups, modifiers] =
    await Promise.all([
      getModifierGroups(),
      getAllModifiers(),
    ]);

  const group =
    groups.find(
      item => item.code === code,
    ) ?? null;

  if (!group) {
    return createEmptyProductPresentationForm();
  }

  const options = modifiers
    .filter(
      modifier =>
        modifier.group_id === group.id,
    )
    .sort((left, right) => {
      // El orden real para el producto se carga desde
      // product_modifier_options en AdminProducts.
      // Aquí usamos nombre solamente como fallback estable.
      return left.name.localeCompare(
        right.name,
        'es',
        { sensitivity: 'base' },
      );
    })
    .map((modifier, index) => ({
      id: modifier.id,
      clientId: `presentation-${modifier.id}`,
      name: modifier.name,
      extraPrice: String(
        Number(modifier.extra_price ?? 0),
      ),
      isAvailable:
        modifier.is_available !== false,
      _fallbackIndex: index,
    }))
    .map(({ _fallbackIndex: _ignored, ...option }) => option);

  return {
    enabled:
      group.is_active &&
      options.some(option => option.isAvailable),
    groupId: group.id,
    options:
      options.length > 0
        ? options
        : createEmptyProductPresentationForm().options,
  };
}

export async function saveProductPresentationDefinition(
  productId: string,
  productName: string,
  form: ProductPresentationForm,
): Promise<SavedProductPresentation> {
  const code =
    getProductPresentationGroupCode(
      productId,
    );

  const [groups, modifiers] =
    await Promise.all([
      getModifierGroups(),
      getAllModifiers(),
    ]);

  let group =
    groups.find(
      item => item.code === code,
    ) ?? null;

  if (!form.enabled) {
    if (group) {
      await updateModifierGroup(
        group.id,
        {
          name: `Presentación · ${productName}`,
          position: group.position,
          isActive: false,
          kind: 'option',
        },
      );

      const groupModifiers =
        modifiers.filter(
          modifier =>
            modifier.group_id === group?.id,
        );

      await Promise.all(
        groupModifiers
          .filter(
            modifier =>
              modifier.is_available,
          )
          .map(modifier =>
            setModifierAvailable(
              modifier.id,
              false,
            ),
          ),
      );
    }

    return {
      groupId: null,
      modifierIds: [],
    };
  }

  const normalized = normalizeAndValidateForm(
    form,
  );

  if (!group) {
    group = await createModifierGroup({
      code,
      name: `Presentación · ${productName}`,
      position: 0,
      kind: 'option',
    });
  } else {
    group = await updateModifierGroup(
      group.id,
      {
        name: `Presentación · ${productName}`,
        position: group.position,
        isActive: true,
        kind: 'option',
      },
    );
  }

  const existing = modifiers.filter(
    modifier =>
      modifier.group_id === group?.id,
  );

  const retainedIds = new Set<string>();
  const modifierIds: string[] = [];

  for (const option of normalized) {
    if (option.id) {
      const current = existing.find(
        modifier =>
          modifier.id === option.id,
      );

      if (!current) {
        throw new Error(
          `La presentación "${option.name}" ya no existe. Vuelve a abrir el producto e inténtalo otra vez.`,
        );
      }

      const updated = await updateModifier(
        current.id,
        {
          name: option.name,
          extraPrice: option.extraPrice,
          groupId: group.id,
          isAvailable: option.isAvailable,
        },
      );

      retainedIds.add(updated.id);
      modifierIds.push(updated.id);
      continue;
    }

    const created = await createModifier({
      name: option.name,
      extraPrice: option.extraPrice,
      groupId: group.id,
    });

    if (!option.isAvailable) {
      await setModifierAvailable(
        created.id,
        false,
      );
    }

    retainedIds.add(created.id);
    modifierIds.push(created.id);
  }

  await Promise.all(
    existing
      .filter(
        modifier =>
          !retainedIds.has(modifier.id) &&
          modifier.is_available,
      )
      .map(modifier =>
        setModifierAvailable(
          modifier.id,
          false,
        ),
      ),
  );

  return {
    groupId: group.id,
    modifierIds,
  };
}

function normalizeAndValidateForm(
  form: ProductPresentationForm,
): Array<{
  id: string | null;
  name: string;
  extraPrice: number;
  isAvailable: boolean;
}> {
  if (form.options.length < 2) {
    throw new Error(
      'Agrega al menos dos presentaciones.',
    );
  }

  const names = new Set<string>();
  let availableCount = 0;

  const normalized = form.options.map(
    option => {
      const name = option.name.trim();
      const extraPrice = Number(
        option.extraPrice,
      );

      if (!name) {
        throw new Error(
          'Todas las presentaciones deben tener nombre.',
        );
      }

      const normalizedName = name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('es');

      if (names.has(normalizedName)) {
        throw new Error(
          `La presentación "${name}" está repetida.`,
        );
      }

      names.add(normalizedName);

      if (
        !Number.isFinite(extraPrice) ||
        extraPrice < 0
      ) {
        throw new Error(
          `El costo extra de "${name}" no es válido.`,
        );
      }

      if (option.isAvailable) {
        availableCount += 1;
      }

      return {
        id: option.id,
        name,
        extraPrice,
        isAvailable: option.isAvailable,
      };
    },
  );

  if (availableCount === 0) {
    throw new Error(
      'Debe haber al menos una presentación disponible.',
    );
  }

  return normalized;
}
