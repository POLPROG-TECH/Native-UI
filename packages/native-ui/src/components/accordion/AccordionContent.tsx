import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import { usePresence } from '../../hooks/usePresence';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface AccordionContentProps {
  children: ReactNode;
  expanded: boolean;
  testID: string | undefined;
}

/**
 * An open section has no fixed height and clips nothing, so its content can grow.
 * On the way the content is out of the flow: on a phone a box of a given height
 * would squeeze what is inside, and the text would stay invisible to the end.
 */
function useReveal(progress: SharedValue<number>) {
  const { contentShift } = useTheme().components.accordion;
  const height = useSharedValue(0);
  const revealStyle = useAnimatedStyle(() => {
    const isOpen = progress.get() === 1;

    return {
      height: isOpen ? 'auto' : height.get() * progress.get(),
      overflow: isOpen ? 'visible' : 'hidden',
      opacity: Math.min(1, progress.get()),
    };
  }, [height, progress]);
  const contentStyle = useAnimatedStyle(
    () => ({
      position: progress.get() === 1 ? 'relative' : 'absolute',
      transform: [{ translateY: contentShift * (progress.get() - 1) }],
    }),
    [progress, contentShift],
  );

  return { revealStyle, contentStyle, measure: (natural: number) => height.set(natural) };
}

function useAccordionMotion(isExpanded: boolean) {
  const { expandDurationMs, collapseDurationMs } = useTheme().components.accordion;
  const progress = useTransition(isExpanded ? 1 : 0, {
    durationMs: isExpanded ? expandDurationMs : collapseDurationMs,
    spring: isExpanded ? MOTION_KIND.grow : undefined,
  });

  return {
    progress,
    isMounted: usePresence(isExpanded, collapseDurationMs),
  };
}

/** Not mounted while closed. */
export function AccordionContent(props: AccordionContentProps) {
  const { progress, isMounted } = useAccordionMotion(props.expanded);

  return isMounted ? <Reveal {...props} progress={progress} /> : null;
}

interface RevealProps extends AccordionContentProps {
  /** 0 is closed, 1 is open. */
  progress: SharedValue<number>;
}

function Reveal({ children, expanded, progress, testID }: RevealProps) {
  const { paddingHorizontal, contentPaddingBottom } = useTheme().components.accordion;
  const { revealStyle, contentStyle, measure } = useReveal(progress);

  return (
    <Animated.View
      style={revealStyle}
      pointerEvents={expanded ? 'auto' : 'none'}
      {...(expanded ? {} : hiddenFromAccessibility)}
    >
      <Animated.View
        testID={testID}
        onLayout={(event) => measure(event.nativeEvent.layout.height)}
        style={[
          styles.fullWidth,
          { paddingHorizontal, paddingBottom: contentPaddingBottom },
          contentStyle,
        ]}
      >
        {children}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    left: 0,
    right: 0,
  },
});
