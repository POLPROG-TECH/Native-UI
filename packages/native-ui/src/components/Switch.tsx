import React, { useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Switch as RNSwitch,
  type AccessibilityProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import { getHaptics } from '../utils/haptics';
import { useFocusRing } from '../hooks/useFocusRing';
import { hiddenFromAccessibility } from '../utils/hiddenFromAccessibility';
import { switchControlSemantics, switchRowSemantics } from './switch/switchSemantics';

export interface SwitchProps {
  /** Whether the switch is on */
  value: boolean;
  onValueChange: (value: boolean) => void;
  /** Label displayed next to the switch */
  label?: string;
  /** Secondary text below the label */
  subtitle?: string;
  /**
   * Accessible name. Required when there is no `label`, since a bare switch
   * has no text to read; with a `label` it replaces the default name.
   * @default `label` and `subtitle`
   */
  accessibilityLabel?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the row (or of the bare wrapper when there is no text). */
  testID?: string;
}

function buildSwitchRowStyle(
  theme: Theme,
  disabled: boolean,
  style: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  const tokens = theme.components.switch;

  return [
    styles.row,
    { minHeight: tokens.minHeight, gap: tokens.gap },
    disabled && { opacity: theme.opacity.disabled },
    style,
  ];
}

function useHapticValueChange(onValueChange: (value: boolean) => void): (value: boolean) => void {
  return useCallback(
    (newValue: boolean) => {
      getHaptics().light();
      onValueChange(newValue);
    },
    [onValueChange],
  );
}

function useRowToggle(value: boolean, disabled: boolean, onValueChange: (value: boolean) => void) {
  const handleChange = useHapticValueChange(onValueChange);
  const handleToggle = useCallback(() => {
    if (!disabled) {
      handleChange(!value);
    }
  }, [disabled, handleChange, value]);

  return { handleChange, handleToggle };
}

interface SwitchControlProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled: boolean;
  semantics: AccessibilityProps;
}

function SwitchControl({ value, onValueChange, disabled, semantics }: SwitchControlProps) {
  const theme = useTheme();

  return (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: theme.colors.controlTrack, true: theme.colors.primary }}
      thumbColor={theme.colors.controlThumb}
      ios_backgroundColor={theme.colors.controlTrack}
      {...semantics}
    />
  );
}

function SwitchText({ label, subtitle }: Pick<SwitchProps, 'label' | 'subtitle'>) {
  const theme = useTheme();
  const subtitleStyle = [
    theme.typography.caption,
    { color: theme.colors.textTertiary, marginTop: theme.components.switch.subtitleMarginTop },
  ];

  return (
    <View style={styles.labelContainer} {...hiddenFromAccessibility}>
      {label ? (
        <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>{label}</Text>
      ) : null}
      {subtitle ? <Text style={subtitleStyle}>{subtitle}</Text> : null}
    </View>
  );
}

function BareSwitch(props: SwitchProps) {
  const { value, disabled = false, style, testID } = props;
  const theme = useTheme();
  const handleChange = useHapticValueChange(props.onValueChange);
  const semantics = switchControlSemantics({ name: props.accessibilityLabel, value, disabled });

  return (
    <View testID={testID} style={buildSwitchRowStyle(theme, disabled, style)}>
      <SwitchControl
        value={value}
        onValueChange={handleChange}
        disabled={disabled}
        semantics={semantics}
      />
    </View>
  );
}

function LabelledSwitch(props: SwitchProps) {
  const { value, label, subtitle, disabled = false, testID } = props;
  const theme = useTheme();
  const { handleChange, handleToggle } = useRowToggle(value, disabled, props.onValueChange);
  const { focusProps, focusRingStyle } = useFocusRing();
  const name = props.accessibilityLabel ?? [label, subtitle].filter(Boolean).join(', ');
  const semantics = switchRowSemantics({ name, value, disabled, onControlChange: handleChange });

  return (
    <Pressable
      testID={testID}
      onPress={handleToggle}
      disabled={disabled}
      {...focusProps}
      style={[buildSwitchRowStyle(theme, disabled, props.style), focusRingStyle]}
      {...semantics.row}
    >
      <SwitchText label={label} subtitle={subtitle} />
      <SwitchControl
        value={value}
        onValueChange={semantics.onControlChange}
        disabled={disabled}
        semantics={semantics.control}
      />
    </Pressable>
  );
}

/**
 * A toggle switch with optional label and subtitle. When a label or subtitle
 * is provided the whole row is tappable (matching native settings rows) and
 * the subtitle is announced as part of the accessible label.
 */
export const Switch = React.memo(function Switch(props: SwitchProps) {
  if (!props.label && !props.subtitle) {
    return <BareSwitch {...props} />;
  }

  return <LabelledSwitch {...props} />;
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelContainer: {
    flex: 1,
  },
});
