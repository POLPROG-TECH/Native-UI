import React, { useCallback, useMemo } from 'react';
import { Text, View, type LayoutChangeEvent, type TextStyle, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import { SystemIcon } from '../../primitives/SystemIcon';
import { CheckboxBox } from '../checkbox/CheckboxBox';
import { CHOICE_ROLE, type ChoiceRole } from '../selection/choiceRole';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { buildSelectRowStyles, selectStyles } from './selectStyles';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { FadePressable } from '../press/FadePressable';

export interface SelectRowAppearance {
  primaryColor: string;
  primaryLightColor: string;
  textPrimaryColor: string;
  textSecondaryColor: string;
  bodyStyle: TextStyle;
  optionStyle: ViewStyle;
  iconSize: number;
  disabledOpacity: number;
}

export function useSelectRowAppearance(): SelectRowAppearance {
  const theme = useTheme();

  return useMemo(
    () => ({
      primaryColor: theme.colors.primaryText,
      primaryLightColor: theme.colors.primaryLight,
      textPrimaryColor: theme.colors.textPrimary,
      textSecondaryColor: theme.colors.textSecondary,
      bodyStyle: theme.typography.body,
      optionStyle: buildSelectRowStyles(theme.components.select).option,
      iconSize: theme.components.select.optionIconSize,
      disabledOpacity: theme.opacity.disabled,
    }),
    [theme],
  );
}

interface SelectRowProps {
  label: string;
  icon?: IconSlot;
  value: string;
  role: ChoiceRole;
  isSelected: boolean;
  isDisabled: boolean;
  onSelect: (value: string) => void;
  onMeasure?: (value: string, height: number) => void;
  appearance: SelectRowAppearance;
}

export const SelectRow = React.memo(function SelectRow(props: SelectRowProps) {
  const { value, role, isSelected, isDisabled, onSelect, onMeasure, appearance } = props;
  const handlePress = useCallback(() => onSelect(value), [onSelect, value]);
  const handleLayout = useCallback(
    ({ nativeEvent }: LayoutChangeEvent) => onMeasure?.(value, nativeEvent.layout.height),
    [onMeasure, value],
  );
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return (
    <FadePressable
      onPress={handlePress}
      onLayout={onMeasure ? handleLayout : undefined}
      disabled={isDisabled}
      {...focusProps}
      style={[
        selectStyles.option,
        appearance.optionStyle,
        isSelected && { backgroundColor: appearance.primaryLightColor },
        isDisabled && { opacity: appearance.disabledOpacity },
        focusRingStyle,
      ]}
      {...accessibilityStateProps(role, rowState(role, isSelected, isDisabled))}
      accessibilityLabel={props.label}
    >
      <SelectRowContent {...props} />
    </FadePressable>
  );
});

function rowState(role: ChoiceRole, isSelected: boolean, isDisabled: boolean) {
  return role === CHOICE_ROLE.checkbox
    ? { checked: isSelected, disabled: isDisabled }
    : { selected: isSelected, disabled: isDisabled };
}

function SelectionMark({ role, isSelected, appearance }: SelectRowProps) {
  if (role === CHOICE_ROLE.checkbox) {
    return <CheckboxBox checked={isSelected} size="sm" />;
  }

  return isSelected ? (
    <SystemIcon name="check" color={appearance.primaryColor} size={appearance.iconSize} />
  ) : null;
}

function SelectRowContent(props: SelectRowProps) {
  const { label, icon, isSelected, appearance } = props;
  const labelColor = isSelected ? appearance.primaryColor : appearance.textPrimaryColor;
  const iconColor = isSelected ? appearance.primaryColor : appearance.textSecondaryColor;

  return (
    <>
      {icon ? (
        <View {...hiddenFromAccessibility}>
          {renderIconSlot(icon, { color: iconColor, size: appearance.iconSize })}
        </View>
      ) : null}
      <Text style={[appearance.bodyStyle, { color: labelColor, flex: 1 }]}>{label}</Text>
      <SelectionMark {...props} />
    </>
  );
}
