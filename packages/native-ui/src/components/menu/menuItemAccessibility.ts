import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { isWeb } from '../../utils/platform';
import type { MenuItem } from './types';

/**
 * Phones have no role for a menu item with a check mark; there the state says it.
 * The types of React Native do not know the role either.
 */
export function menuItemAccessibility(item: MenuItem): object {
  const { label, hint, selected, disabled = false } = item;
  const accessibilityLabel = hint ? `${label}, ${hint}` : label;

  if (isWeb() && selected !== undefined) {
    return {
      role: 'menuitemcheckbox',
      'aria-checked': selected,
      'aria-disabled': disabled,
      accessibilityLabel,
    };
  }

  return {
    ...accessibilityStateProps('menuitem', { disabled, checked: selected }),
    accessibilityLabel,
  };
}
