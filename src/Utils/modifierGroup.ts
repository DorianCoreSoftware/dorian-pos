import {
  Modifier,
} from '../types';

export function getModifierGroupLabel(
  modifier:
    Pick<
      Modifier,
      'group'
    >,
): string | null {
  if (
    modifier.group?.code?.startsWith(
      'product_presentation_',
    )
  ) {
    return 'Presentación';
  }

  return modifier.group?.name ?? null;
}

export function getModifierGroupCode(
  modifier:
    Pick<
      Modifier,
      'group'
    >,
): string | null {
  return modifier.group?.code ?? null;
}


export function isProductPresentationModifier(
  modifier:
    Pick<Modifier, 'group'>,
): boolean {
  return Boolean(
    modifier.group?.code?.startsWith(
      'product_presentation_',
    ),
  );
}

export function getModifierDisplayText(
  modifier:
    Pick<Modifier, 'name' | 'group'>,
): string {
  const groupLabel =
    getModifierGroupLabel(
      modifier,
    );

  return groupLabel
    ? `${groupLabel}: ${modifier.name}`
    : modifier.name;
}
