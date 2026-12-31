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

export function useTooltipPosition(
  placement: TooltipPlacement,
  visible: boolean,
): TooltipPositionResult {
  const triggerRef = useRef<ViewRef>(null);
  const [trigger, setTrigger] = useState<Rect | null>(null);
  const [bubble, setBubble] = useState<Size | null>(null);
  const window = useWindowDimensions();
  const { offset, edgeInset } = useTheme().components.tooltip;

  useAdjustOnChange(visible, () => setTrigger(null));
  useEffect(() => {
    if (visible && triggerRef.current) {
      measureInWindow(triggerRef.current, setTrigger);
    }
  }, [visible]);

  const onBubbleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;

    setBubble({ width, height });
  }, []);

  const position: TooltipPosition | null =
    trigger && bubble
      ? resolveTooltipPosition({ placement, trigger, bubble, window, offset, edgeInset })
      : null;

  return { triggerRef, onBubbleLayout, position };
}
