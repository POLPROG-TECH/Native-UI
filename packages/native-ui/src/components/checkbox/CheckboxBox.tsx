import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { DrawnCheck } from '../../primitives/systemIcon/DrawnCheck';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { useMarkMotion } from '../selection/useMarkMotion';
import type { CheckboxSize } from './types';

export interface CheckboxBoxProps {
  checked: boolean;
  size: CheckboxSize;
  testID?: string;
}

function outlineStyle(theme: Theme, size: CheckboxSize): ViewStyle {
  const tokens = theme.components.checkbox;

  return {
    width: tokens[size].size,
    height: tokens[size].size,
    borderRadius: tokens[size].radius,
    borderWidth: tokens.borderWidth,
    borderColor: theme.colors.controlBorder,
  };
}

/** Lies over the outline, so no ring of it shows around the fill. */
function fillLook(theme: Theme, size: CheckboxSize): ViewStyle {
  const { borderWidth, [size]: box } = theme.components.checkbox;

  return {
    inset: -borderWidth,
    borderRadius: box.radius,
    backgroundColor: theme.colors.primary,
  };
}

export function CheckboxBox({ checked, size, testID }: CheckboxBoxProps) {
  const theme = useTheme();
  const tokens = theme.components.checkbox;
  const { fillStyle, mark } = useMarkMotion(checked, tokens);
  const partID = (part: string) => (testID && checked ? `${testID}-${part}` : undefined);

  return (
    <View
      testID={testID ? `${testID}-box` : undefined}
      {...hiddenFromAccessibility}
      style={outlineStyle(theme, size)}
    >
      <Animated.View
        testID={partID('fill')}
        style={[styles.fill, fillLook(theme, size), !checked && styles.empty, fillStyle]}
      >
        <DrawnCheck
          progress={mark}
          size={tokens[size].iconSize}
          color={theme.colors.onPrimary}
          testID={partID('check')}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    opacity: 0,
  },
});
