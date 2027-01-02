import type React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { TouchLayer } from '../../gestures/TouchLayer';
import { usePresence } from '../../hooks/usePresence';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface ButtonContentSource {
  title: string;
  icon?: React.ReactNode;
  renderLeft?: () => React.ReactNode;
  renderRight?: () => React.ReactNode;
  renderBackground?: () => React.ReactNode;
  numberOfLines?: number;
}

export interface ButtonContentProps {
  content: ButtonContentSource;
  loading: boolean;
  labelStyle: StyleProp<TextStyle>;
  spinnerColor: string;
}

function ButtonBackground({ render }: { render: () => React.ReactNode }) {
  return (
    <>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {render()}
      </View>
      <TouchLayer />
    </>
  );
}

function ButtonSpinner({ color, isShown }: { color: string; isShown: boolean }) {
  const { duration } = useTheme();
  const progress = useTransition(isShown ? 1 : 0, {
    durationMs: duration.normal,
    spring: isShown ? MOTION_KIND.pop : undefined,
    from: 0,
  });
  const popStyle = useAnimatedStyle(
    () => ({ opacity: Math.min(1, progress.get()), transform: [{ scale: progress.get() }] }),
    [progress],
  );

  return (
    <Animated.View {...hiddenFromAccessibility} style={[styles.spinner, popStyle]}>
      <ActivityIndicator color={color} size="small" />
    </Animated.View>
  );
}

/** Steps back while the spinner takes its place. */
function useContentStyle(isLoading: boolean) {
  const { duration, components } = useTheme();
  const { loadingContentScale } = components.button;
  const strength = useTransition(isLoading ? 0 : 1, { durationMs: duration.fast });

  return useAnimatedStyle(
    () => ({
      opacity: strength.get(),
      transform: [{ scale: loadingContentScale + (1 - loadingContentScale) * strength.get() }],
    }),
    [strength, loadingContentScale],
  );
}

export function ButtonContent({ content, loading, labelStyle, spinnerColor }: ButtonContentProps) {
  const { components, duration } = useTheme();
  const tokens = components.button;
  const { renderLeft, renderBackground } = content;
  const contentStyle = useContentStyle(loading);
  const hasSpinner = usePresence(loading, duration.normal);

  return (
    <>
      {renderBackground ? <ButtonBackground render={renderBackground} /> : null}
      {/* Hidden instead of unmounted, so the button keeps its width while loading. */}
      <Animated.View
        style={[styles.content, { gap: tokens.gap }, loading && styles.hidden, contentStyle]}
      >
        {renderLeft ? renderLeft() : content.icon}
        <Text
          style={[styles.label, labelStyle]}
          numberOfLines={content.numberOfLines ?? tokens.maxLabelLines}
        >
          {content.title}
        </Text>
        {content.renderRight?.()}
      </Animated.View>
      {hasSpinner ? <ButtonSpinner color={spinnerColor} isShown={loading} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '100%',
  },
  label: {
    flexShrink: 1,
  },
  hidden: {
    opacity: 0,
  },
  spinner: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
