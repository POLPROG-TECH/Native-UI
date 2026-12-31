import React from 'react';
import { fireEvent, screen } from '@testing-library/react';

type PickerProps = Record<string, unknown>;

interface PickerOutcomes {
  confirm: (picked: Date) => void;
  cancel: () => void;
}

const PICKER_TEST_ID = 'native-picker';

export const PICKED_DATE = new Date(2025, 5, 15, 10, 30);

export const PICKED_TIME = new Date(2001, 0, 1, 16, 45);

function notify(listener: unknown, ...details: unknown[]): void {
  if (typeof listener === 'function') {
    listener(...details);
  }
}

function renderPicker(props: PickerProps, { confirm, cancel }: PickerOutcomes) {
  return React.createElement('button', {
    'data-testid': PICKER_TEST_ID,
    'data-mode': props.mode,
    'data-display': props.display,
    onClick: () => confirm(props.mode === 'time' ? PICKED_TIME : PICKED_DATE),
    onKeyDown: ({ key }: React.KeyboardEvent) => {
      if (key === 'Escape') {
        cancel();
      }
    },
  });
}

export const MockDateTimePicker = jest.fn<React.ReactElement, [PickerProps]>((props) =>
  renderPicker(props, {
    confirm: (picked) => notify(props.onValueChange, { nativeEvent: {} }, picked),
    cancel: () => notify(props.onDismiss),
  }),
);

/**
 * Version 9.0: a cancel hands over the current value too, so only the event
 * type tells it apart.
 */
export const SingleListenerPicker = jest.fn<React.ReactElement, [PickerProps]>((props) =>
  renderPicker(props, {
    confirm: (picked) => notify(props.onChange, { type: 'set' }, picked),
    cancel: () => notify(props.onChange, { type: 'dismissed' }, props.value),
  }),
);

export function pickInNativePicker(): void {
  fireEvent.click(screen.getByTestId(PICKER_TEST_ID));
}

export function cancelNativePicker(): void {
  fireEvent.keyDown(screen.getByTestId(PICKER_TEST_ID), { key: 'Escape' });
}
