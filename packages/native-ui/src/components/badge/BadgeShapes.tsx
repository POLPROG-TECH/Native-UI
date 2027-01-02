import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { usePopOnChange } from '../../hooks/usePopOnChange';
import { useTheme } from '../../theme';
import { FONT_WEIGHT } from '../../tokens/fonts';
import type { ColorScheme } from '../../tokens/colors';
import type { BadgeVariant } from './types';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

interface BadgeShapeProps {
  variant: BadgeVariant;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const ON_COLOR = {
  primary: 'onPrimary',
  error: 'onError',
  warning: 'onWarning',
  success: 'onSuccess',
  info: 'onInfo',
} as const satisfies Record<BadgeVariant, keyof ColorScheme>;

export function BadgeDot({ variant, style, testID }: BadgeShapeProps) {
  const theme = useTheme();
  const { dotSize } = theme.components.badge;
  const dotStyle: ViewStyle = {
    width: dotSize,
    height: dotSize,
    borderRadius: dotSize / 2,
    backgroundColor: theme.colors[variant],
  };

  return <View testID={testID} style={[dotStyle, style]} {...hiddenFromAccessibility} />;
}

export function BadgePill({ text, variant, style, testID }: BadgeShapeProps & { text: string }) {
  const theme = useTheme();
  const tokens = theme.components.badge;
  const popStyle = usePopOnChange(text);
  const pillStyle: ViewStyle = {
    minWidth: tokens.minWidth,
    height: tokens.height,
    borderRadius: tokens.height / 2,
    paddingHorizontal: tokens.paddingHorizontal,
    backgroundColor: theme.colors[variant],
  };
  const textStyle = {
    fontSize: tokens.fontSize,
    lineHeight: tokens.lineHeight,
    color: theme.colors[ON_COLOR[variant]],
  };

  return (
    <Animated.View
      testID={testID}
      style={[styles.badge, pillStyle, style, popStyle]}
      accessibilityLabel={text}
    >
      <Text style={[styles.text, textStyle]}>{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: FONT_WEIGHT.bold,
  },
});
