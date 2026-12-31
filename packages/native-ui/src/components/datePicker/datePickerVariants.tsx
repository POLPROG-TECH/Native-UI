import { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '../../theme';
import { isIOS } from '../../utils/platform';
import { NativePicker, type PickerListeners } from './NativePicker';
import { getNativePicker, type NativePickerComponent } from './nativePickerModule';
import { ClearButton, TriggerRow, type TriggerRowProps } from './DatePickerTrigger';
import { buildCompactRowStyle, datePickerStyles } from './datePickerStyles';
import type { DatePickerModel } from './useDatePickerModel';

interface VariantProps {
  model: DatePickerModel;
  Picker: NativePickerComponent;
}

interface OpenedPickerProps extends PickerListeners, Record<string, unknown> {
  Picker: NativePickerComponent;
  value: Date | null;
}

/**
 * Without a value the moment of opening is kept: the native dialogs jump back
 * to `value` whenever it changes.
 */
function OpenedPicker({ value, ...pickerProps }: OpenedPickerProps) {
  const [openedAt] = useState(() => new Date());

  return <NativePicker {...pickerProps} value={value ?? openedAt} />;
}

function sharedTriggerProps(model: DatePickerModel) {
  return {
    icon: model.icon,
    borderColor: model.borderColor,
    disabled: model.disabled,
    accessibleName: model.accessibleName,
    description: model.description,
    onPress: model.handlers.open,
    testID: model.triggerTestID,
  } satisfies Partial<TriggerRowProps>;
}

function IOSCompactPicker({ model, Picker, date }: VariantProps & { date: Date }) {
  const theme = useTheme();

  return (
    <View
      testID={model.triggerTestID}
      style={buildCompactRowStyle(theme, model.borderColor)}
      pointerEvents={model.disabled ? 'none' : 'auto'}
    >
      {model.icon}
      <NativePicker
        Picker={Picker}
        value={date}
        disabled={model.disabled}
        mode={model.mode}
        display="compact"
        locale={model.locale}
        {...model.constraints}
        {...model.handlers.compactPicker}
        themeVariant={model.themeVariant}
        style={[datePickerStyles.fill, { height: theme.components.datePicker.compactPickerHeight }]}
      />
      {model.clear && <ClearButton {...model.clear} />}
    </View>
  );
}

/**
 * The compact picker always shows some date, so an empty field shows a trigger
 * with the placeholder.
 */
function IOSPlaceholderPicker({ model, Picker }: VariantProps) {
  return (
    <>
      <TriggerRow
        {...sharedTriggerProps(model)}
        text={model.view.displayText}
        isPlaceholder
        clearButton={null}
      />
      {model.isPickerVisible && (
        <OpenedPicker
          Picker={Picker}
          value={null}
          mode={model.mode}
          display="default"
          locale={model.locale}
          {...model.constraints}
          {...model.handlers.openedPicker}
          themeVariant={model.themeVariant}
        />
      )}
    </>
  );
}

function FallbackPicker({
  model,
  Picker,
}: {
  model: DatePickerModel;
  Picker: NativePickerComponent | null;
}) {
  return (
    <>
      <TriggerRow
        {...sharedTriggerProps(model)}
        disabled={model.disabled || Picker === null}
        text={model.view.displayText}
        isPlaceholder={model.view.date === null}
        clearButton={model.clear && <ClearButton {...model.clear} />}
      />
      {Picker && model.isPickerVisible && (
        <OpenedPicker
          Picker={Picker}
          value={model.dialogValue}
          mode={model.dialogMode}
          display="default"
          {...model.constraints}
          {...model.handlers.androidDialog}
        />
      )}
    </>
  );
}

export function DatePickerControl({ model }: { model: DatePickerModel }) {
  const NativePicker = getNativePicker();
  const { date } = model.view;

  if (!NativePicker || !isIOS()) {
    return <FallbackPicker model={model} Picker={NativePicker} />;
  }

  if (date === null) {
    return <IOSPlaceholderPicker model={model} Picker={NativePicker} />;
  }

  return <IOSCompactPicker model={model} Picker={NativePicker} date={date} />;
}
