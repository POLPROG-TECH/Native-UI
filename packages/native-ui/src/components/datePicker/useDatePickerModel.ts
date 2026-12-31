import { useId, type ReactNode } from 'react';
import { useTheme } from '../../theme';
import { COLOR_MODE, type ResolvedColorMode } from '../../theme/colorMode';
import type { Theme } from '../../theme/types';
import { isAndroid } from '../../utils/platform';
import {
  buildFieldIds,
  fieldAccessibleName,
  fieldHintProps,
  type DescribedControlProps,
  type FieldIds,
} from '../field/fieldAccessibility';
import { DATE_PICKER_MODE, type DatePickerInputProps, type DatePickerMode } from './types';
import { formatDisplay, parseValue } from './datePickerUtils';
import { useDatetimeFlow, usePickerVisibility } from './pickerState';
import { useDatePickerHandlers, type DatePickerHandlers } from './useDatePickerHandlers';
import type { ClearButtonProps } from './DatePickerTrigger';

export interface DatePickerFieldConfig {
  mode: DatePickerMode;
  locale: string;
  disabled: boolean;
  accessibleName?: string;
  icon?: ReactNode;
  borderColor: string;
  themeVariant: ResolvedColorMode;
  constraints: { minimumDate?: Date; maximumDate?: Date };
  triggerTestID?: string;
}

export interface DateValueView {
  date: Date | null;
  displayText: string;
}

export interface DatePickerModel extends DatePickerFieldConfig {
  ids: FieldIds;
  description: DescribedControlProps;
  view: DateValueView;
  handlers: DatePickerHandlers;
  isPickerVisible: boolean;
  dialogMode: DatePickerMode;
  dialogValue: Date | null;
  clear: ClearButtonProps | null;
}

function resolveFieldConfig(props: DatePickerInputProps, theme: Theme): DatePickerFieldConfig {
  const mode = props.mode ?? DATE_PICKER_MODE.date;
  const { minimumDate, maximumDate, testID } = props;

  return {
    mode,
    locale: props.locale ?? theme.locale,
    disabled: props.disabled ?? false,
    accessibleName: fieldAccessibleName(props, theme.labels.required),
    icon: props.icon,
    borderColor: props.error ? theme.colors.error : theme.colors.controlBorder,
    themeVariant: theme.isDark ? COLOR_MODE.dark : COLOR_MODE.light,
    constraints: mode === DATE_PICKER_MODE.time ? {} : { minimumDate, maximumDate },
    triggerTestID: testID ? `${testID}-trigger` : undefined,
  };
}

function describeDateValue(
  props: DatePickerInputProps,
  config: DatePickerFieldConfig,
  defaultPlaceholder: string,
): DateValueView {
  const { value } = props;
  const date = value ? parseValue(value, config.mode) : null;
  const placeholderText = props.placeholder ?? defaultPlaceholder;
  const displayText = date ? formatDisplay(date, config.locale, config.mode) : placeholderText;

  return { date, displayText };
}

function resolveDialogMode(mode: DatePickerMode, isDayChosen: boolean): DatePickerMode {
  if (!isAndroid() || mode !== DATE_PICKER_MODE.datetime) {
    return mode;
  }

  return isDayChosen ? DATE_PICKER_MODE.time : DATE_PICKER_MODE.date;
}

function describeClearButton(
  props: DatePickerInputProps,
  onPress: () => void,
  defaultLabel: string,
): ClearButtonProps {
  return {
    onPress,
    accessibilityLabel: props.clearAccessibilityLabel ?? defaultLabel,
    testID: props.testID ? `${props.testID}-clear` : undefined,
  };
}

export function useDatePickerModel(props: DatePickerInputProps): DatePickerModel {
  const theme = useTheme();
  const ids = buildFieldIds(useId());
  const config = resolveFieldConfig(props, theme);
  const picker = usePickerVisibility(props.isOpen, props.onOpen, props.onClose);
  const flow = useDatetimeFlow();
  const { mode, disabled } = config;
  const { onChange, onClear } = props;
  const handlers = useDatePickerHandlers({ mode, disabled, picker, flow, onChange, onClear });
  const view = describeDateValue(props, config, theme.labels.selectPlaceholder);
  const isClearable = Boolean(props.clearable) && view.date !== null && !config.disabled;

  return {
    ...config,
    ids,
    description: fieldHintProps(props.hint, ids.hint),
    view,
    handlers,
    isPickerVisible: picker.isVisible,
    dialogMode: resolveDialogMode(config.mode, flow.pendingDate !== null),
    dialogValue: flow.pendingDate ?? view.date,
    clear: isClearable ? describeClearButton(props, handlers.clear, theme.labels.clear) : null,
  };
}
