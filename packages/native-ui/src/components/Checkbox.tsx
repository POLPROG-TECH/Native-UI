import React, { useCallback } from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { getHaptics } from '../utils/haptics';
import { CheckboxBox } from './checkbox/CheckboxBox';
import { CHECKBOX_SIZE, type CheckboxSize } from './checkbox/types';
import { CHOICE_ROLE } from './selection/choiceRole';
import { SelectionLabel, useSelectionRow } from './selection/selectionRow';
import { accessibilityStateProps } from '../utils/accessibilityStateProps';

export interface CheckboxProps {
  /** Whether the checkbox is checked */
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Label displayed next to the checkbox */
  label?: string;
  /** Accessible name; defaults to `label`. Use it for a checkbox without a visible label. */
  accessibilityLabel?: string;
  disabled?: boolean;
  /** Size (default: 'md') */
  size?: CheckboxSize;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the row; the box receives `{testID}-box`, the check mark `{testID}-check`. */
  testID?: string;
}

/**
 * A checkbox with optional label. Accessible and theme-aware.
 */
export const Checkbox = React.memo(function Checkbox({
  checked,
  onChange,
  label,
  accessibilityLabel,
  disabled = false,
  size = CHECKBOX_SIZE.md,
  style,
  testID,
}: CheckboxProps) {
  const { focusProps, rowStyle } = useSelectionRow(CHOICE_ROLE.checkbox, disabled, style);
  const handlePress = useHapticToggle(checked, onChange);

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      {...focusProps}
      disabled={disabled}
      style={rowStyle}
      {...accessibilityStateProps(CHOICE_ROLE.checkbox, { checked, disabled })}
      accessibilityLabel={accessibilityLabel ?? label}
    >
      <CheckboxBox checked={checked} size={size} testID={testID} />
      {label ? <SelectionLabel label={label} /> : null}
    </Pressable>
  );
});

function useHapticToggle(checked: boolean, onChange: (checked: boolean) => void): () => void {
  return useCallback(() => {
    getHaptics().light();
    onChange(!checked);
  }, [checked, onChange]);
}
