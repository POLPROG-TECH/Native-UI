import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import { useTheme } from '../../theme';
import { measureInWindow, type Rect, type ViewRef } from '../../utils/measureView';
import {
  resolveTooltipPosition,
  type Size,
  type TooltipPlacement,
  type TooltipPosition,
} from './tooltipPosition';

export interface TooltipPositionResult {
  triggerRef: RefObject<ViewRef | null>;
  onBubbleLayout: (event: LayoutChangeEvent) => void;
  position: TooltipPosition | null;
}

function useBubbleSize() {
  const [bubble, setBubble] = useState<Size | null>(null);
  const onBubbleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;

    setBubble({ width, height });
  }, []);

  return { bubble, onBubbleLayout };
}

/** Measured each time the bubble shows, because the page may have scrolled. */
function useTriggerRect(visible: boolean) {
  const triggerRef = useRef<ViewRef>(null);
  const [trigger, setTrigger] = useState<Rect | null>(null);

  useAdjustOnChange(visible, (isVisible) => {
    if (isVisible) {
      setTrigger(null);
    }
  });
  useEffect(() => {
    if (visible && triggerRef.current) {
      measureInWindow(triggerRef.current, setTrigger);
    }
  }, [visible]);

  return { triggerRef, trigger };
}

export function useTooltipPosition(
  placement: TooltipPlacement,
  visible: boolean,
): TooltipPositionResult {
  const { triggerRef, trigger } = useTriggerRect(visible);
  const { bubble, onBubbleLayout } = useBubbleSize();
  const window = useWindowDimensions();
  const { offset, edgeInset, radius, arrowSize } = useTheme().components.tooltip;
  const space = { offset, edgeInset, arrowInset: radius + arrowSize / 2 };
  const position =
    trigger && bubble
      ? resolveTooltipPosition({ placement, trigger, bubble, window, ...space })
      : null;

  return { triggerRef, onBubbleLayout, position };
}
