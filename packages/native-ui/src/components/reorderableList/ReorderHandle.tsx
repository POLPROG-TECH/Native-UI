import { StyleSheet, type AccessibilityActionEvent } from 'react-native';
import { DragArea } from '../../gestures/DragArea';
import type { DragPlan } from '../../gestures/types';
import { useFocusRing } from '../../hooks/useFocusRing';
import { SystemIcon } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import { dragSurfaceStyle } from '../../utils/dragSurface';
import type { KeyDownEvent } from '../../utils/keyDownEvent';
import { isWeb } from '../../utils/platform';
import { MOVE_ACTION, MOVE_KEYS, stepForAction, stepForKey } from './moveSteps';
import type { CarryMessage } from './useRowDrag';

interface ReorderHandleProps {
  plan: DragPlan<CarryMessage>;
  rowLabel: string;
  isEnabled: boolean;
  /** @param by -1 is one place up, 1 is one place down. */
  onStep: (by: number) => void;
}

function useMoveActions({ isEnabled, onStep }: ReorderHandleProps) {
  const { moveUp, moveDown } = useTheme().labels;

  if (!isEnabled) {
    return {};
  }

  return {
    accessibilityActions: [
      { name: MOVE_ACTION.up, label: moveUp },
      { name: MOVE_ACTION.down, label: moveDown },
    ],
    onAccessibilityAction: ({ nativeEvent }: AccessibilityActionEvent) =>
      onStep(stepForAction(nativeEvent.actionName)),
  };
}

function keyboardProps({ isEnabled, onStep }: ReorderHandleProps) {
  if (!isWeb() || !isEnabled) {
    return {};
  }

  return {
    'aria-keyshortcuts': MOVE_KEYS,
    onKeyDown: (event: KeyDownEvent) => {
      const by = stepForKey(event.nativeEvent.key);

      if (by !== 0) {
        event.preventDefault();
        onStep(by);
      }
    },
  };
}

export function ReorderHandle(props: ReorderHandleProps) {
  const { plan, rowLabel, isEnabled } = props;
  const { colors, components, labels, opacity } = useTheme();
  const { handleSize, handleIconSize } = components.animatedList;
  const { focusProps, focusRingStyle } = useFocusRing();
  const size = { width: handleSize, height: handleSize, borderRadius: handleSize / 2 };

  return (
    <DragArea
      plan={plan}
      accessible
      focusable={isEnabled}
      accessibilityRole="button"
      accessibilityLabel={labels.reorder(rowLabel)}
      accessibilityState={{ disabled: !isEnabled }}
      {...useMoveActions(props)}
      {...keyboardProps(props)}
      {...focusProps}
      style={[
        styles.handle,
        size,
        { opacity: isEnabled ? 1 : opacity.disabled },
        dragSurfaceStyle(),
        focusRingStyle,
      ]}
    >
      <SystemIcon name="grip" size={handleIconSize} color={colors.textSecondary} />
    </DragArea>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
