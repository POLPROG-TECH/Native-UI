import { useCallback, useRef, useState, type RefObject } from 'react';
import { measureInWindow, type Rect, type ViewRef } from '../../utils/measureView';

export interface AnchorPoint {
  x: number;
  y: number;
}

export type MeasureAnchor = (onMeasured: (anchor: Rect) => void) => void;

export interface PopoverAnchor {
  triggerRef: RefObject<ViewRef | null>;
  measureAnchor: MeasureAnchor;
  /** Whether the card belongs to a point, such as the one of a right click, and not to the trigger. */
  isPoint: boolean;
  /** `null` goes back to the trigger. */
  pointAt: (point: AnchorPoint | null) => void;
}

export function usePopoverAnchor(): PopoverAnchor {
  const triggerRef = useRef<ViewRef>(null);
  const [point, pointAt] = useState<AnchorPoint | null>(null);
  const measureAnchor = useCallback<MeasureAnchor>(
    (onMeasured) => {
      if (point) {
        onMeasured({ ...point, width: 0, height: 0 });

        return;
      }

      if (triggerRef.current) {
        measureInWindow(triggerRef.current, onMeasured);
      }
    },
    [point],
  );

  return { triggerRef, measureAnchor, isPoint: point !== null, pointAt };
}
