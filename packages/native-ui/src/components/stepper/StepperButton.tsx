import { StyleSheet } from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { SystemIcon, type SystemIconName } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { FadePressable } from '../press/FadePressable';

export interface StepperButtonProps {
  glyph: Extract<SystemIconName, 'plus' | 'minus'>;
  accessibilityLabel: string;
  'aria-describedby': string | undefined;
  disabled: boolean;
  onPress: () => void;
  testID: string | undefined;
}

function buttonStyle(theme: Theme, disabled: boolean) {
  const tokens = theme.components.stepper;

  return [
    styles.button,
    { width: tokens.buttonSize, height: tokens.buttonSize, borderRadius: tokens.radius },
    disabled && { opacity: theme.opacity.disabled },
  ];
}

export function StepperButton(props: StepperButtonProps) {
  const { disabled } = props;
  const theme = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <FadePressable
      testID={props.testID}
      onPress={props.onPress}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={props.accessibilityLabel}
      aria-describedby={props['aria-describedby']}
      {...accessibilityStateProps('button', { disabled })}
      style={[buttonStyle(theme, disabled), focusRingStyle]}
    >
      <SystemIcon
        name={props.glyph}
        color={theme.colors.textPrimary}
        size={theme.components.stepper.iconSize}
      />
    </FadePressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
