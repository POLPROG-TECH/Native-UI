import { useLayoutEffect, useState } from 'react';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { Pressable, Text } from 'react-native';
import { PinInput } from '../../src/components/PinInput';
import { usePinChange } from '../../src/components/pinInput/usePinChange';
import { NativeUIProvider } from '../../src/theme';
import { renderWithTheme } from '../test-utils';

const LABEL = 'Verification code';

function type(text: string) {
  fireEvent.change(screen.getByLabelText(LABEL), { target: { value: text } });
}

function ControlledPin({ onComplete }: { onComplete: (code: string) => void }) {
  const [code, setCode] = useState('');

  return (
    <>
      <PinInput
        accessibilityLabel={LABEL}
        value={code}
        onChangeText={setCode}
        onComplete={onComplete}
        length={4}
      />
      <Pressable onPress={() => setCode('')}>
        <Text>Clear</Text>
      </Pressable>
    </>
  );
}

interface PastedPinProps {
  value: string;
  onComplete: (code: string) => void;
}

/** The same code comes in before the passive effects. */
function PastedPin({ value, onComplete }: PastedPinProps) {
  useLayoutEffect(() => {
    if (!value) {
      type('0481');
    }
  }, [value]);

  return (
    <NativeUIProvider>
      <PinInput
        accessibilityLabel={LABEL}
        value={value}
        onChangeText={() => {}}
        onComplete={onComplete}
        length={4}
      />
    </NativeUIProvider>
  );
}

describe('PinInput onComplete', () => {
  describe('GIVEN an app that applies the new value late', () => {
    describe('WHEN the platform reports the complete code twice before that', () => {
      it('THEN onComplete fires once', () => {
        const onComplete = jest.fn();
        const { result } = renderHook(() =>
          usePinChange({ value: '482', onChangeText: () => {}, onComplete }, 4),
        );

        act(() => {
          result.current('4821');
          result.current('4821');
        });

        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN an app that empties the field in onComplete', () => {
    describe('WHEN the same code is pasted twice', () => {
      it('THEN onComplete fires for each and the field is empty', () => {
        const onComplete = jest.fn();

        function Screen() {
          const [code, setCode] = useState('');

          const handleComplete = (completed: string) => {
            onComplete(completed);
            setCode('');
          };

          return (
            <PinInput
              accessibilityLabel={LABEL}
              value={code}
              onChangeText={setCode}
              onComplete={handleComplete}
              length={4}
            />
          );
        }

        renderWithTheme(<Screen />);
        type('1234');
        type('1234');

        expect(onComplete.mock.calls).toEqual([['1234'], ['1234']]);
        expect(screen.getByLabelText(LABEL)).toHaveValue('');
      });
    });
  });

  describe('GIVEN a field whose code has completed once', () => {
    describe('WHEN a different complete code replaces it', () => {
      it('THEN onComplete fires for the new code', () => {
        const onComplete = jest.fn();
        renderWithTheme(<ControlledPin onComplete={onComplete} />);

        type('1111');
        type('2222');

        expect(onComplete.mock.calls).toEqual([['1111'], ['2222']]);
      });
    });

    describe('WHEN a digit is deleted and entered again', () => {
      it('THEN the same code completes a second time', () => {
        const onComplete = jest.fn();
        renderWithTheme(<ControlledPin onComplete={onComplete} />);

        type('0481');
        type('048');
        type('0481');

        expect(onComplete.mock.calls).toEqual([['0481'], ['0481']]);
      });
    });

    describe('WHEN the app clears the field and the same code is pasted again', () => {
      it('THEN it completes a second time', () => {
        const onComplete = jest.fn();
        renderWithTheme(<ControlledPin onComplete={onComplete} />);

        type('0481');
        fireEvent.click(screen.getByText('Clear'));
        type('0481');

        expect(onComplete).toHaveBeenCalledTimes(2);
      });

      it('THEN it does so also when the paste comes right after the render', () => {
        const onComplete = jest.fn();
        const { rerender } = render(<PastedPin value="" onComplete={onComplete} />);
        rerender(<PastedPin value="0481" onComplete={onComplete} />);

        rerender(<PastedPin value="" onComplete={onComplete} />);

        expect(onComplete.mock.calls).toEqual([['0481'], ['0481']]);
      });
    });
  });
});
