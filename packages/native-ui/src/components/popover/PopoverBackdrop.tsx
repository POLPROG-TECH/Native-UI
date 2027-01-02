import { Pressable, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { isWeb } from '../../utils/platform';

interface PopoverBackdropProps {
  onPress: () => void;
  /** 0 before the card comes, 1 while it is there. */
  progress: SharedValue<number>;
}

/**
 * Not a stop for the keyboard: focus has to go to the content, and Escape
 * closes. A right click closes as well, or the menu of the browser covers ours.
 */
function webOnlyProps(onPress: () => void) {
  if (!isWeb()) {
    return {};
  }

  const onContextMenu = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    onPress();
  };

  return { tabIndex: -1, onContextMenu } as const;
}

function BackdropTint({
  color,
  progress,
}: { color: string } & Pick<PopoverBackdropProps, 'progress'>) {
  const fadeStyle = useAnimatedStyle(
    () => ({ opacity: Math.min(1, Math.max(0, progress.get())) }),
    [progress],
  );

  return <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: color }, fadeStyle]} />;
}

export function PopoverBackdrop({ onPress, progress }: PopoverBackdropProps) {
  const { labels, components } = useTheme();
  const { backdropColor } = components.popover;

  return (
    <Pressable
      style={StyleSheet.absoluteFill}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={labels.close}
      {...webOnlyProps(onPress)}
    >
      {backdropColor ? <BackdropTint color={backdropColor} progress={progress} /> : null}
    </Pressable>
  );
}
