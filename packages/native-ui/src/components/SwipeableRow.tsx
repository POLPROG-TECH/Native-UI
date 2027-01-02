import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAnimatedStyle } from 'react-native-reanimated';
import { DragArea } from '../gestures/DragArea';
import { DRAG_AXIS } from '../gestures/types';
import { useScreenReaderEnabled } from '../hooks/useScreenReaderEnabled';
import { useTheme } from '../theme';
import { dragSurfaceStyle } from '../utils/dragSurface';
import { hiddenFromAccessibility } from '../utils/hiddenFromAccessibility';
import { isWeb } from '../utils/platform';
import { SwipeActions } from './swipeableRow/SwipeActions';
import { ROW_SIDE } from './swipeableRow/swipeMath';
import type { SwipeableRowProps } from './swipeableRow/types';
import { useSwipeableRow } from './swipeableRow/useSwipeableRow';

export { SWIPE_ACTION_TONE } from './swipeableRow/types';
export type { SwipeableRowProps, SwipeAction, SwipeActionTone } from './swipeableRow/types';

/** Over an open row, where a tap closes it instead of pressing what is inside. */
function CloseArea({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      focusable={false}
      style={StyleSheet.absoluteFill}
      {...hiddenFromAccessibility}
    />
  );
}

type Row = ReturnType<typeof useSwipeableRow>;

function RowSurface({ row, children }: { row: Row; children: ReactNode }) {
  const { surface } = useTheme().colors;
  const { offset } = row.place;
  const placeStyle = useAnimatedStyle(
    () => ({ transform: [{ translateX: offset.get() }] }),
    [offset],
  );

  return (
    <DragArea
      plan={row.plan}
      style={[{ backgroundColor: surface }, dragSurfaceStyle(DRAG_AXIS.horizontal), placeStyle]}
    >
      {children}
      {row.isOpen && <CloseArea onPress={row.close} />}
    </DragArea>
  );
}

/**
 * A row with actions under it, which a swipe uncovers. A long swipe runs the
 * outermost one at once. Opening a row closes the one that was open before.
 *
 * A swipe is invisible and some people cannot do it, so the actions are also
 * buttons for screen readers, and the keyboard opens the row when it reaches
 * them. Dimensions come from `theme.components.swipeableRow`.
 *
 * @example
 * ```tsx
 * <SwipeableRow
 *   leadingActions={[{ id: 'read', label: 'Read', tone: 'primary', onPress: markAsRead }]}
 *   trailingActions={[
 *     { id: 'archive', label: 'Archive', onPress: archive },
 *     { id: 'delete', label: 'Delete', tone: 'danger', onPress: remove },
 *   ]}
 * >
 *   <ListItem title="Invoice 2026/12" omitSpacing />
 * </SwipeableRow>
 * ```
 */
export function SwipeableRow(props: SwipeableRowProps) {
  const { radius } = useTheme().components.swipeableRow;
  const row = useSwipeableRow(props);
  /* In a browser they are reachable while they are transparent. */
  const isReachable = useScreenReaderEnabled() && !isWeb();

  return (
    <View
      testID={props.testID}
      onLayout={(event) => row.place.width.set(event.nativeEvent.layout.width)}
      style={[styles.clip, { borderRadius: radius }, props.style]}
    >
      {[ROW_SIDE.left, ROW_SIDE.right].map((side) => (
        <SwipeActions
          key={side}
          side={side}
          actions={row.actions[side]}
          place={row.place}
          isReachable={isReachable}
          readAfter={side === ROW_SIDE.left ? 0 : row.actions.left.length}
          onRun={row.run}
          onFocusChange={(isFocused) => row.follow(side, isFocused)}
        />
      ))}
      <RowSurface row={row}>{props.children}</RowSurface>
    </View>
  );
}

const styles = StyleSheet.create({
  clip: {
    overflow: 'hidden',
  },
});
