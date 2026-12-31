import type { StyleProp, ViewStyle } from 'react-native';
import type { IconSlot } from '../../primitives/iconSlot';

export interface SelectOption<T extends string = string> {
  /** Human-readable label shown in the dropdown list. */
  label: string;
  /** Unique value representing this option. */
  value: T;
  /**
   * Optional leading icon. Pass a render function `({ color, size }) => node`
   * to follow the theme (`textSecondary`, or `primaryText` when selected, at
   * `select.optionIconSize`); a React node or an emoji string also works.
   */
  icon?: IconSlot;
  /** Dims the option and blocks choosing or removing it. @default false */
  disabled?: boolean;
}

/** State of the options that the app loads. */
export const SELECT_STATUS = {
  ready: 'ready',
  loading: 'loading',
  failed: 'failed',
} as const;

export type SelectStatus = (typeof SELECT_STATUS)[keyof typeof SELECT_STATUS];

/** How the option list finds and loads its options; shared by Select and MultiSelect. */
export interface SelectSearchProps {
  /**
   * Shows a search field that filters the options by label. Case and
   * diacritics do not matter.
   * @default true when `onSearch` is given, else false
   */
  searchable?: boolean;
  /**
   * Called with the query after a pause in typing, and with `''` when a
   * searched sheet closes. The app answers with new `options`, which are then
   * shown as they are. Ignore answers to older queries: they can arrive last.
   */
  onSearch?: (query: string) => void;
  /** @default labels.search */
  searchPlaceholder?: string;
  /** @default 'ready' */
  status?: SelectStatus;
  /** Adds a button to the error shown when `status` is `failed`. */
  onRetry?: () => void;
  /** The end of the list is near: load the next page. Called only while `status` is `ready`. */
  onEndReached?: () => void;
}

export interface SelectProps<T extends string = string> extends SelectSearchProps {
  /** Label displayed above the trigger in uppercase. */
  label?: string;
  /** The currently selected value, or `null` when nothing is selected. */
  value?: T | null;
  /** Array of options displayed in the dropdown list. */
  options: SelectOption<T>[];
  /** Describes `value` when `options` do not contain it, e.g. before they are loaded. */
  selectedOption?: SelectOption<T>;
  /** Callback fired when the user picks an option. Receives the selected `value`. */
  onChange?: (value: T) => void;
  /**
   * Placeholder text shown when no value is selected.
   * @default labels.selectPlaceholder from `NativeUIConfig.labels`
   */
  placeholder?: string;
  /**
   * Caption of the cancel row at the bottom of the option sheet.
   * @default labels.cancel
   */
  cancelLabel?: string;
  /**
   * Accessible name of the sheet backdrop.
   * @default labels.close
   */
  closeAccessibilityLabel?: string;
  /** Help text below the trigger; screen readers read it as the hint. */
  hint?: string;
  /** Error message displayed below the trigger in the theme's error color. */
  error?: string;
  /**
   * Marks the field as required by appending a red asterisk to the label.
   * @default false
   */
  required?: boolean;
  /**
   * When `true`, dims the trigger and prevents opening the dropdown.
   * @default false
   */
  disabled?: boolean;
  /** Additional styles applied to the outer wrapper `View`. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Identifies the field; the option sheet gets `${testID}-sheet`. */
  testID?: string;
}
