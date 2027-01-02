import { StyleSheet, type StyleProp, type TextStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';

export interface ChoiceLabelProps {
  children: string;
  isChosen: boolean;
  chosenColor: string;
  style: StyleProp<TextStyle>;
}

/** The label of a tab or a segment, whose color fades while the mark slides to it. */
export function ChoiceLabel({ children, isChosen, chosenColor, style }: ChoiceLabelProps) {
  const { colors, duration } = useTheme();
  const color = colors.textSecondary;
  /* A color the app gave to the label stays; the choice does not change it. */
  const isPainted = StyleSheet.flatten(style)?.color === undefined;
  const progress = useTransition(isChosen ? 1 : 0, { durationMs: duration.fast });
  const fadeStyle = useAnimatedStyle(
    () => ({ color: interpolateColor(progress.get(), [0, 1], [color, chosenColor]) }),
    [progress, color, chosenColor],
  );

  return (
    <Animated.Text
      numberOfLines={1}
      style={[style, isPainted && [{ color: isChosen ? chosenColor : color }, fadeStyle]]}
    >
      {children}
    </Animated.Text>
  );
}
