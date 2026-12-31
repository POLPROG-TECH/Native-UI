import type React from 'react';
import type { IconSlot } from '../../primitives/iconSlot';

export interface ListItemSlotInput {
  icon?: IconSlot;
  renderIcon?: () => React.ReactNode;
  trailing?: React.ReactNode;
  renderTrailing?: () => React.ReactNode;
  showChevron?: boolean;
  onPress?: () => void;
}

export interface ListItemSlots {
  icon: IconSlot;
  trailing: React.ReactNode;
  showChevron: boolean;
}

export function resolveListItemSlots({
  icon,
  renderIcon,
  trailing,
  renderTrailing,
  showChevron,
  onPress,
}: ListItemSlotInput): ListItemSlots {
  const resolvedIcon = renderIcon ? renderIcon() : icon;
  const resolvedTrailing = renderTrailing ? renderTrailing() : trailing;

  return {
    icon: resolvedIcon,
    trailing: resolvedTrailing,
    showChevron: showChevron ?? (onPress !== undefined && !resolvedTrailing),
  };
}
