import type React from 'react';
import { useMemo, type FunctionComponent } from 'react';
import type { ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../theme';
import { SelectField, sheetTestID } from './select/SelectField';
import { SelectOptionSheet } from './select/SelectOptionSheet';
import { useSelectState } from './select/useSelectState';
import { buildSelectRowStyles, selectStyles } from './select/selectStyles';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../hooks/usePlacedFocusRing';
import type { SelectProps } from './select/types';
import { accessibilityStateProps } from '../utils/accessibilityStateProps';
import { FadePressable } from './press/FadePressable';
export { SELECT_STATUS } from './select/types';
export type { SelectOption, SelectProps, SelectSearchProps, SelectStatus } from './select/types';

export interface SelectTriggerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  testID?: string;
}

export interface SelectOptionItemProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** @default false */
  selected?: boolean;
  /** Dims the row and blocks the press. @default false */
  disabled?: boolean;
  onPress?: () => void;
  testID?: string;
}

function SelectComponent<T extends string = string>(props: SelectProps<T>) {
  const state = useSelectState(props);

  return (
    <SelectField field={props} sheet={state} valueText={state.selectedOption?.label}>
      <SelectOptionSheet {...props} state={state} testID={sheetTestID(props.testID)} />
    </SelectField>
  );
}

function SelectTrigger({ children, style, onPress, disabled = false, testID }: SelectTriggerProps) {
  const { select } = useTheme().components;
  const rowStyles = useMemo(() => buildSelectRowStyles(select), [select]);
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.outside);

  return (
    <FadePressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      {...focusProps}
      style={[selectStyles.trigger, rowStyles.trigger, style, focusRingStyle]}
      {...accessibilityStateProps('button', { disabled })}
    >
      {children}
    </FadePressable>
  );
}

SelectTrigger.displayName = 'Select.Trigger';

function SelectOptionItem(props: SelectOptionItemProps) {
  const { selected = false, disabled = false } = props;
  const { components, opacity } = useTheme();
  const { select } = components;
  const rowStyles = useMemo(() => buildSelectRowStyles(select), [select]);
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return (
    <FadePressable
      testID={props.testID}
      onPress={props.onPress}
      disabled={disabled}
      {...focusProps}
      style={[
        selectStyles.option,
        rowStyles.option,
        disabled && { opacity: opacity.disabled },
        props.style,
        focusRingStyle,
      ]}
      {...accessibilityStateProps('radio', { selected, disabled })}
    >
      {props.children}
    </FadePressable>
  );
}

SelectOptionItem.displayName = 'Select.Option';

const parts: {
  Trigger: FunctionComponent<SelectTriggerProps>;
  Option: FunctionComponent<SelectOptionItemProps>;
} = { Trigger: SelectTrigger, Option: SelectOptionItem };

/**
 * Modal-based select/picker. Opens a scrollable option list in a `BottomSheet`
 * (drag handle, swipe and escape-gesture dismissal, width cap on tablets and
 * web) with a full-width Cancel action. No native picker dependencies.
 *
 * Supports both the monolithic API and a compound component pattern:
 *
 * @example Monolithic
 * ```tsx
 * const options = [
 *   { label: 'USD', value: 'usd', icon: (p) => <CashIcon {...p} /> },
 *   { label: 'EUR', value: 'eur', icon: '💶' },
 * ];
 * <Select label="Currency" value={currency} options={options} onChange={setCurrency} />
 * ```
 *
 * @example Compound
 * ```tsx
 * <Select.Trigger onPress={open}><Text>Pick...</Text></Select.Trigger>
 * <Select.Option selected={v === 'a'} onPress={() => pick('a')}><Text>A</Text></Select.Option>
 * ```
 */
export const Select = Object.assign(SelectComponent, parts);
