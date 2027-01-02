import type React from 'react';
import { Text, View } from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import { SystemIcon } from '../../primitives/SystemIcon';
import { fieldButtonAccessibility, type DescribedControlProps } from '../field/fieldAccessibility';
import {
  buildTriggerFrameStyle,
  buildTriggerPressStyle,
  datePickerStyles,
} from './datePickerStyles';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { FadePressable } from '../press/FadePressable';

export interface TriggerRowProps {
  icon?: React.ReactNode;
  text: string;
  isPlaceholder: boolean;
  borderColor: string;
  disabled: boolean;
  accessibleName?: string;
  description: DescribedControlProps;
  onPress: () => void;
  clearButton: React.ReactNode;
  testID?: string;
}

/**
 * The clear button sits beside the pressable area, because VoiceOver cannot
 * reach a button within a button.
 */
export function TriggerRow(props: TriggerRowProps) {
  const { text, isPlaceholder, disabled, clearButton } = props;
  const theme = useTheme();
  const textColor = isPlaceholder ? theme.colors.textTertiary : theme.colors.textPrimary;
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <View style={buildTriggerFrameStyle(theme, props.borderColor, Boolean(clearButton))}>
      <FadePressable
        testID={props.testID}
        style={[buildTriggerPressStyle(theme, Boolean(clearButton)), focusRingStyle]}
        onPress={props.onPress}
        {...focusProps}
        disabled={disabled}
        hitSlop={theme.components.datePicker.triggerHitSlop}
        {...fieldButtonAccessibility(props.accessibleName, text)}
        {...props.description}
        {...accessibilityStateProps('button', { disabled })}
      >
        {props.icon}
        <Text style={[theme.typography.body, datePickerStyles.fill, { color: textColor }]}>
          {text}
        </Text>
      </FadePressable>
      {clearButton}
    </View>
  );
}

export interface ClearButtonProps {
  onPress: () => void;
  accessibilityLabel: string;
  testID?: string;
}

export function ClearButton({ onPress, accessibilityLabel, testID }: ClearButtonProps) {
  const theme = useTheme();
  const tokens = theme.components.datePicker;
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <FadePressable
      testID={testID}
      onPress={onPress}
      {...focusProps}
      hitSlop={tokens.clearHitSlop}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={[datePickerStyles.center, { padding: tokens.clearPadding }, focusRingStyle]}
    >
      <SystemIcon
        name="close"
        size={tokens.clearIconSize}
        color={theme.colors.textTertiary}
        testID={testID ? `${testID}-icon` : undefined}
      />
    </FadePressable>
  );
}
