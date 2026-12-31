import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export const DATE_PICKER_MODE = { date: 'date', time: 'time', datetime: 'datetime' } as const;

export type DatePickerMode = (typeof DATE_PICKER_MODE)[keyof typeof DATE_PICKER_MODE];

export interface DatePickerInputProps {
  label?: string;
  /**
   * Current value as a formatted string.
   * - `'date'` mode: ISO date `YYYY-MM-DD`
   * - `'time'` mode: `HH:MM`
   * - `'datetime'` mode: ISO datetime `YYYY-MM-DDTHH:MM`
   *
   * Pass an empty string to indicate no selection (shows `placeholder`).
   */
  value: string;
  onChange: (value: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  containerStyle?: StyleProp<ViewStyle>;
  /** Help text below the control. */
  hint?: string;
  error?: string;
  /** @default false */
  required?: boolean;
  /** @default `NativeUIConfig.locale` */
  locale?: string;
  icon?: React.ReactNode;
  /** @default 'date' */
  mode?: DatePickerMode;
  /** @default false */
  disabled?: boolean;
  /**
   * Shown while `value` is empty.
   * @default labels.selectPlaceholder from `NativeUIConfig.labels`
   */
  placeholder?: string;
  /** Test ID of the root; the trigger receives `{testID}-trigger`, the clear button `{testID}-clear`. */
  testID?: string;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** @default false */
  clearable?: boolean;
  onClear?: () => void;
  /**
   * Accessible name of the clear button.
   * @default labels.clear from `NativeUIConfig.labels`
   */
  clearAccessibilityLabel?: string;
}
