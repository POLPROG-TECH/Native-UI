import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { PopoverArrow } from './PopoverArrow';
import { buildCardStyle, popoverInnerRadius } from './popoverStyles';
import type { PopoverCardLayout } from './usePopoverLayout';

interface PopoverCardProps {
  layout: PopoverCardLayout;
  /** 0 before the card comes, 1 while it is there. */
  progress: SharedValue<number>;
  showArrow: boolean;
  onEscape: () => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  testID?: string;
  children: ReactNode;
}

/** Solid before the spring swings back, or the page would shine through for a moment. */
const OPAQUE_AT = 0.7;

function useGrowStyle(progress: SharedValue<number>) {
  const { enterScale } = useTheme().components.popover;

  return useAnimatedStyle(
    () => ({
      opacity: Math.min(1, Math.max(0, progress.get() / OPAQUE_AT)),
      transform: [{ scale: enterScale + (1 - enterScale) * progress.get() }],
    }),
    [enterScale, progress],
  );
}

/** Scrolls when the card has less room than its content needs. */
function PopoverContent(
  props: Omit<PopoverCardProps, 'progress' | 'showArrow' | 'onEscape' | 'style'>,
) {
  const radius = popoverInnerRadius(useTheme());

  return (
    <ScrollView
      style={[styles.scroll, { borderRadius: radius }]}
      alwaysBounceVertical={false}
      keyboardShouldPersistTaps="handled"
    >
      <View
        testID={props.testID ? `${props.testID}-content` : undefined}
        onLayout={props.layout.onContentLayout}
        style={props.contentStyle}
      >
        {props.children}
      </View>
    </ScrollView>
  );
}

export function PopoverCard(props: PopoverCardProps) {
  const { layout, progress, showArrow, onEscape, ...content } = props;
  const theme = useTheme();
  const growStyle = useGrowStyle(progress);
  const cardStyle = buildCardStyle(theme, layout.widthLimit, props.style);

  return (
    <Animated.View
      testID={props.testID}
      onLayout={layout.onCardLayout}
      accessibilityViewIsModal
      onAccessibilityEscape={onEscape}
      style={[styles.card, cardStyle, layout.placeStyle, growStyle]}
    >
      {showArrow && layout.position ? (
        <PopoverArrow
          position={layout.position}
          cardWidth={layout.cardWidth}
          color={cardStyle.backgroundColor}
        />
      ) : null}
      <PopoverContent {...content} layout={layout} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
  },
  scroll: {
    flexGrow: 0,
  },
});
