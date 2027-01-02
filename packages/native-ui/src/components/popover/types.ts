import type { PopupKind } from '../../utils/popupKind';

export const POPOVER_PLACEMENT = { top: 'top', bottom: 'bottom' } as const;

export type PopoverPlacement = (typeof POPOVER_PLACEMENT)[keyof typeof POPOVER_PLACEMENT];

/** Which sides of the card and of its trigger line up, in the reading direction. */
export const POPOVER_ALIGN = { start: 'start', center: 'center', end: 'end' } as const;

export type PopoverAlign = (typeof POPOVER_ALIGN)[keyof typeof POPOVER_ALIGN];

/** Spread them on the button that opens the popover: `Button`, `IconButton` or a `Pressable`. */
export interface PopoverTriggerProps {
  onPress: () => void;
  'aria-expanded': boolean;
  'aria-haspopup': PopupKind;
}

export interface PopoverVisibilityProps {
  /** Controlled visibility. Without it the trigger opens and closes the popover by itself. */
  visible?: boolean;
  /** Called when the popover wants to open or to close. */
  onVisibleChange?: (visible: boolean) => void;
}
