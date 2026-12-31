import type { NumberInputValue } from '../../components/numberInput/evaluateNumber';
import type { FieldBinding } from './types';

type OptionalFieldBinding<T> = Omit<FieldBinding<T>, 'value'> & { value: T | undefined };

/** For `Input` and `TextArea`. A field without a value shows as empty. */
export function textInputProps(field: OptionalFieldBinding<string>) {
  return {
    value: field.value ?? '',
    onChangeText: field.onChange,
    onBlur: field.onBlur,
    error: field.error,
    editable: !field.disabled,
    ref: field.ref,
  };
}

/** For `NumberInput`. Its value may be `INVALID_NUMBER`, so `validate` has to check for it. */
export function numberInputProps(field: OptionalFieldBinding<NumberInputValue>) {
  return {
    value: field.value ?? null,
    onChange: field.onChange,
    onBlur: field.onBlur,
    error: field.error,
    editable: !field.disabled,
    ref: field.ref,
  };
}

/**
 * For controls that change in one step: `Select`, `MultiSelect`,
 * `DatePickerInput`, `SegmentedControl`. They have no blur, so a change counts
 * as a visit.
 */
export function valueProps<T>(field: FieldBinding<T>) {
  return {
    value: field.value,
    onChange: (value: T) => {
      field.onChange(value);
      field.onBlur();
    },
    error: field.error,
    disabled: field.disabled,
  };
}

function withBoolean(field: OptionalFieldBinding<boolean>): FieldBinding<boolean> {
  return { ...field, value: field.value ?? false };
}

/** For `Switch`, `ListSwitchItem` and `SettingsSwitchRow`. */
export function switchProps(field: OptionalFieldBinding<boolean>) {
  const { value, onChange, disabled } = valueProps(withBoolean(field));

  return { value, onValueChange: onChange, disabled };
}

/** For `Checkbox`. */
export function checkboxProps(field: OptionalFieldBinding<boolean>) {
  const { value, onChange, disabled } = valueProps(withBoolean(field));

  return { checked: value, onChange, disabled };
}
