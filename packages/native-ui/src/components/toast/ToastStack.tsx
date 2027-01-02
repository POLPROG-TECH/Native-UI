import { useCallback, useState } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { measureStack, placeToast, type StackShape } from './stackLayout';
import { resolveEdgeStyle } from './toastAppearance';
import { ToastCard } from './ToastCard';
import type { DismissRules } from './toastLifecycle';
import type { ActiveToast, ToastId, ToastPosition } from './types';
import { useStackAttention } from './useStackAttention';

export interface ToastStackProps {
  /** Oldest first, so the newest card is drawn last and lies on top. */
  toasts: ReadonlyArray<ActiveToast>;
  position: ToastPosition;
  offset: number;
  maxVisible: number;
  expanded: boolean;
  swipeToDismiss: boolean;
  rules: DismissRules;
}

function useMeasuredHeights() {
  const [heights, setHeights] = useState<ReadonlyMap<ToastId, number>>(new Map());
  const measure = useCallback((id: ToastId, height: number) => {
    setHeights((known) => (known.get(id) === height ? known : new Map(known).set(id, height)));
  }, []);

  return { heights, measure };
}

/** How many newer toasts stand in front; the ones on their way out no longer count. */
function depthOf(toasts: ReadonlyArray<ActiveToast>, position: number): number {
  return toasts.slice(position + 1).filter(({ isLeaving }) => !isLeaving).length;
}

function useStackShape(props: ToastStackProps, isOpen: boolean) {
  const tokens = useTheme().components.toast;
  const { heights, measure } = useMeasuredHeights();
  const staying = props.toasts.filter(({ isLeaving }) => !isLeaving);
  const shape: StackShape = {
    heights: staying.map(({ id }) => heights.get(id) ?? 0).reverse(),
    isExpanded: props.expanded || props.rules.isScreenReaderEnabled || isOpen,
    tokens: { ...tokens, maxVisible: props.maxVisible },
  };

  return { shape, measure };
}

function useStackStyle({ position, offset }: ToastStackProps, shape: StackShape): ViewStyle {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { marginHorizontal, zIndex } = theme.components.toast;

  return {
    ...resolveEdgeStyle(theme, { position, insets, offset }),
    left: marginHorizontal,
    right: marginHorizontal,
    zIndex,
    height: measureStack(shape),
  };
}

export function ToastStack(props: ToastStackProps) {
  const { toasts, position, rules, swipeToDismiss } = props;
  const attention = useStackAttention(toasts);
  const { shape, measure } = useStackShape(props, attention.isOpen);
  const stackStyle = useStackStyle(props, shape);
  const cards = toasts.map((toast, order) => ({ toast, index: depthOf(toasts, order) }));

  return (
    <View
      style={[styles.stack, stackStyle]}
      pointerEvents={attention.isOpen ? 'auto' : 'box-none'}
      {...attention.pointerHandlers}
    >
      {cards.map(({ toast, index }) => (
        <ToastCard
          key={toast.id}
          toast={toast}
          index={index}
          placement={placeToast(index, shape)}
          position={position}
          rules={rules}
          swipeToDismiss={swipeToDismiss}
          attention={attention}
          onMeasure={measure}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    position: 'absolute',
  },
});
