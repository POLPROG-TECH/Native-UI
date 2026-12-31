import type { GestureResponderEvent } from 'react-native';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import { NativeUIProvider } from '../../src/theme';
import { createGestureEvent } from '../shared/gestures';
import { act, render, screen } from './test-utils';

jest.mock(
  '@react-native-community/datetimepicker',
  () => ({ __esModule: true, default: () => null }),
  { virtual: true },
);

interface DueDateProps {
  onOpen: () => void;
  disabled?: boolean;
}

function DueDate({ onOpen, disabled }: DueDateProps) {
  return (
    <NativeUIProvider config={{ colorMode: 'light' }}>
      <DatePickerInput
        label="Due"
        value=""
        onChange={() => {}}
        onOpen={onOpen}
        disabled={disabled}
      />
    </NativeUIProvider>
  );
}

function touch(step: 'onResponderGrant' | 'onResponderRelease') {
  const listener: (event: GestureResponderEvent) => void = screen.getByRole('button').props[step];

  return act(() => listener(createGestureEvent()));
}

describe('DatePickerInput (real React Native renderer)', () => {
  describe('GIVEN a finger that already rests on the field', () => {
    describe('WHEN it lifts', () => {
      it('THEN the picker opens', async () => {
        const onOpen = jest.fn();
        await render(<DueDate onOpen={onOpen} />);

        await touch('onResponderGrant');
        await touch('onResponderRelease');

        expect(onOpen).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the field gets disabled before it lifts', () => {
      it('THEN the picker stays closed', async () => {
        const onOpen = jest.fn();
        const { rerender } = await render(<DueDate onOpen={onOpen} />);

        await touch('onResponderGrant');
        await rerender(<DueDate onOpen={onOpen} disabled />);
        await touch('onResponderRelease');

        expect(onOpen).not.toHaveBeenCalled();
      });
    });
  });
});
