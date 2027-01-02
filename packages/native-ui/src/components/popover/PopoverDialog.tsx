import { useMemo, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { useDialogReady } from '../dialog/DialogWindow';
import { KeyboardArea } from '../dialog/KeyboardArea';
import { NamedModal } from '../dialog/NamedModal';
import { useDialogOpen } from '../dialog/useDialogOpen';
import { PopoverBackdrop } from './PopoverBackdrop';
import { PopoverCard } from './PopoverCard';
import { PopoverSpotContext } from './PopoverContext';
import type { PopoverPosition } from './popoverPosition';
import type { PopoverPlacement } from './types';
import { usePopoverLayout, type PopoverLayoutOptions } from './usePopoverLayout';
import { useHasOpened } from './usePopoverVisibility';

export interface PopoverDialogProps extends PopoverLayoutOptions {
  isOpen: boolean;
  onClose: () => void;
  name: string | undefined;
  /** `nativeID` of the trigger, which names the dialog when it has no name of its own. */
  triggerID: string;
  showArrow?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  testID?: string;
  children: ReactNode;
}

function usePopoverMotion(wanted: PopoverPlacement, position: PopoverPosition | null) {
  const { enterDurationMs, exitDurationMs } = useTheme().components.popover;
  const isOpen = useDialogOpen();
  const isReady = useDialogReady();
  const isPlaced = isReady && position !== null;
  const placement = position?.placement ?? wanted;
  const spot = useMemo(() => ({ placement, isPlaced }), [placement, isPlaced]);
  const progress = useTransition(isOpen && isPlaced ? 1 : 0, {
    durationMs: isOpen ? enterDurationMs : exitDurationMs,
    spring: isOpen ? MOTION_KIND.pop : undefined,
    from: 0,
  });

  return { spot, progress };
}

/** Inside the dialog, so every opening measures the trigger and the content again. */
function PopoverFrame(props: PopoverDialogProps) {
  const { onClose, showArrow = false } = props;
  const { frameRef, measure, ...layout } = usePopoverLayout(props);
  const { spot, progress } = usePopoverMotion(props.placement, layout.position);

  return (
    <KeyboardArea style={styles.fill}>
      <View ref={frameRef} onLayout={measure} style={styles.fill}>
        <PopoverBackdrop onPress={onClose} progress={progress} />
        <PopoverSpotContext.Provider value={spot}>
          <PopoverCard
            layout={layout}
            progress={progress}
            showArrow={showArrow}
            onEscape={onClose}
            style={props.style}
            contentStyle={props.contentStyle}
            testID={props.testID}
          >
            {props.children}
          </PopoverCard>
        </PopoverSpotContext.Provider>
      </View>
    </KeyboardArea>
  );
}

/** The window of `Popover` and `Menu`: a dialog, so nothing on the screen can cover the card. */
export function PopoverDialog(props: PopoverDialogProps) {
  const { isOpen, onClose, name, triggerID } = props;
  const { exitDurationMs } = useTheme().components.popover;
  const hasOpened = useHasOpened(isOpen);

  if (!hasOpened) {
    return null;
  }

  return (
    <NamedModal
      name={name}
      labelledBy={triggerID}
      visible={isOpen}
      exitMs={exitDurationMs}
      onClose={onClose}
    >
      <PopoverFrame {...props} />
    </NamedModal>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
