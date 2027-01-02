import { useId, type RefObject } from 'react';
import type { ViewRef } from '../../utils/measureView';
import type { PopupKind } from '../../utils/popupKind';
import type { PopoverTriggerProps, PopoverVisibilityProps } from './types';
import { usePopoverAnchor, type AnchorPoint, type MeasureAnchor } from './usePopoverAnchor';
import { usePopoverVisibility } from './usePopoverVisibility';

export interface PopoverState {
  /** `null` opens the card at the trigger. */
  openAt: (point: AnchorPoint | null) => void;
  close: () => void;
  /** Whether the card belongs to a point, such as the one of a right click. */
  isPoint: boolean;
  trigger: { triggerRef: RefObject<ViewRef | null>; triggerID: string };
  dialog: {
    isOpen: boolean;
    onClose: () => void;
    triggerID: string;
    measureAnchor: MeasureAnchor;
  };
}

export function popoverTriggerProps(
  kind: PopupKind,
  isOpen: boolean,
  onPress: () => void,
): PopoverTriggerProps {
  return { onPress, 'aria-expanded': isOpen, 'aria-haspopup': kind };
}

/** The state `Popover` and `Menu` share, sorted by the part that needs it. */
export function usePopover(props: PopoverVisibilityProps): PopoverState {
  const triggerID = useId();
  const { isOpen, open, close } = usePopoverVisibility(props);
  const { triggerRef, measureAnchor, isPoint, pointAt } = usePopoverAnchor();

  const openAt = (point: AnchorPoint | null) => {
    pointAt(point);
    open();
  };

  return {
    openAt,
    close,
    isPoint,
    trigger: { triggerRef, triggerID },
    dialog: { isOpen, onClose: close, triggerID, measureAnchor },
  };
}
