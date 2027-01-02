import { useContext, type ComponentRef, type Ref } from 'react';
import { StyleSheet, View, type ScrollView, type ScrollViewProps } from 'react-native';
import { DragScrollArea } from '../../gestures/DragArea';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { isWeb } from '../../utils/platform';
import { SheetSurfaceContext } from './sheetSurface';

export interface BottomSheetScrollViewProps extends ScrollViewProps {
  ref?: Ref<ComponentRef<typeof ScrollView>>;
}

function neverAtTop(): boolean {
  'worklet';

  return false;
}

/** Without a stop of its own a keyboard could not scroll content that has no buttons. */
function useKeyboardStop() {
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return isWeb() ? { stop: { tabIndex: 0, ...focusProps } as const, focusRingStyle } : {};
}

export function SheetScrollView({ children, style, ...rest }: BottomSheetScrollViewProps) {
  const surface = useContext(SheetSurfaceContext);
  const hiddenHeight = surface?.snap?.hiddenHeight ?? 0;
  const { stop, focusRingStyle } = useKeyboardStop();

  return (
    <DragScrollArea
      {...stop}
      {...rest}
      plan={surface?.plan}
      isAtTop={surface?.isAtTop ?? neverAtTop}
      style={[surface?.snap ? styles.fills : styles.shrinks, focusRingStyle, style]}
    >
      {children}
      {hiddenHeight > 0 && <View style={{ height: hiddenHeight }} />}
    </DragScrollArea>
  );
}

SheetScrollView.displayName = 'BottomSheet.ScrollView';

const styles = StyleSheet.create({
  fills: {
    flex: 1,
  },
  shrinks: {
    flexGrow: 0,
    flexShrink: 1,
  },
});
