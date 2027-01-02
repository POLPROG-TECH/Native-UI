import { Text } from 'react-native';
import { useTheme } from '../../theme';
import { SystemIcon } from '../../primitives/SystemIcon';
import {
  fieldAccessibleName,
  fieldButtonAccessibility,
  fieldHintProps,
} from '../field/fieldAccessibility';
import { buildSelectTriggerStyle } from './selectStyles';
import type { SelectProps } from './types';
import type { SheetState } from './useSelectState';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { FadePressable } from '../press/FadePressable';

interface SelectTriggerButtonProps {
  field: Pick<SelectProps, 'label' | 'placeholder' | 'required' | 'hint' | 'error' | 'disabled'>;
  hintID: string;
  sheet: Pick<SheetState, 'isOpen' | 'open'>;
  valueText: string | undefined;
}

export function SelectTriggerButton(props: SelectTriggerButtonProps) {
  const { field, hintID, sheet, valueText } = props;
  const { required, error, disabled = false } = field;
  const theme = useTheme();
  const placeholder = field.placeholder ?? theme.labels.selectPlaceholder;
  const textColor = valueText ? theme.colors.textPrimary : theme.colors.textTertiary;
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.outside);
  const parts = { label: field.label ?? placeholder, required, error };
  const name = fieldAccessibleName(parts, theme.labels.required);

  return (
    <FadePressable
      onPress={sheet.open}
      disabled={disabled}
      {...focusProps}
      style={[buildSelectTriggerStyle(theme, Boolean(error), disabled), focusRingStyle]}
      {...fieldButtonAccessibility(name, valueText)}
      {...fieldHintProps(field.hint, hintID)}
      {...accessibilityStateProps('button', { disabled, expanded: sheet.isOpen })}
    >
      <Text style={[theme.typography.body, { color: textColor, flex: 1 }]} numberOfLines={1}>
        {valueText ?? placeholder}
      </Text>
      <SystemIcon
        name="chevronDown"
        size={theme.components.select.chevronSize}
        color={theme.colors.textTertiary}
      />
    </FadePressable>
  );
}
