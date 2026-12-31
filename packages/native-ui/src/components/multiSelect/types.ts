import type { StyleProp, ViewStyle } from 'react-native';
import type { SelectOption, SelectSearchProps } from '../select/types';

/** When MultiSelect reports a change. */
export const MULTI_SELECT_COMMIT = {
  /** Once, when the user confirms. Closing the sheet any other way drops the changes. */
  confirm: 'confirm',
  /** On every tap. */
  change: 'change',
} as const;

export type MultiSelectCommit = (typeof MULTI_SELECT_COMMIT)[keyof typeof MULTI_SELECT_COMMIT];

export interface MultiSelectProps<T extends string = string> extends SelectSearchProps {
  /** Label above the trigger and title of the sheet. */
  label?: string;
  options: ReadonlyArray<SelectOption<T>>;
  /** The chosen values, in the order they were chosen. */
  value: ReadonlyArray<T>;
  onChange: (value: T[]) => void;
  /** Describes values that `options` do not contain, e.g. before they are loaded. */
  selectedOptions?: ReadonlyArray<SelectOption<T>>;
  /** @default 'confirm' */
  commitOn?: MultiSelectCommit;
  /** The most values that can be chosen. */
  maxSelected?: number;
  /** @default labels.selectPlaceholder */
  placeholder?: string;
  /** Caption of the button that ends choosing. @default labels.confirm */
  confirmLabel?: string;
  /** @default labels.cancel */
  cancelLabel?: string;
  /** Accessible name of the sheet backdrop. @default labels.close */
  closeAccessibilityLabel?: string;
  /** Help text below the trigger. */
  hint?: string;
  error?: string;
  /** @default false */
  required?: boolean;
  /** @default false */
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  /** Identifies the field; the sheet gets `${testID}-sheet`. */
  testID?: string;
}
