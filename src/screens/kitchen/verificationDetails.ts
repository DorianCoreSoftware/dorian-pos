import type { KitchenOrderItem, KitchenOrderItemComponent } from '../../types';
import { getModifierDisplayText } from '../../Utils/modifierGroup';

function preparation(item: KitchenOrderItem | KitchenOrderItemComponent) {
  const details = (item.modifiers ?? []).map(modifier => getModifierDisplayText(modifier));
  if (item.cooking_method) details.push(item.cooking_method === 'air_fryer' ? 'Freidora de aire' : 'Aceite');
  if (item.notes?.trim()) details.push(item.notes.trim());
  return details;
}

export function verificationDetails(line: KitchenOrderItem): string[] {
  const changes = (line.productChecks ?? [])
    .filter(check => check.isSelected !== (check.defaultSelected ?? true))
    .map(check => (check.isSelected ? 'Agregar ' : 'Sin ') + check.optionName);
  const details = [...changes, ...preparation(line)];
  for (const part of line.components ?? []) {
    const name = part.products?.name || part.label;
    details.push([`↳ ${part.quantity}× ${name}`, ...preparation(part)].join(' · '));
  }
  return details;
}
