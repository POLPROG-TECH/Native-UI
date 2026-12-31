import { useState } from 'react';
import { fireEvent, screen } from '@testing-library/react';
import { AccessibilityInfo, Pressable, Text } from 'react-native';
import { Stepper } from '../../src/components/Stepper';
import { configureHaptics } from '../../src/utils/haptics';
import { captureTheme, createHapticsMock, renderWithTheme } from '../test-utils';

function ControlledStepper({ initial }: { initial: number }) {
  const [value, setValue] = useState(initial);

  return (
    <>
      <Stepper accessibilityLabel="Guests" value={value} onChange={setValue} />
      <Pressable onPress={() => setValue(5)}>
        <Text>Reset to 5</Text>
      </Pressable>
    </>
  );
}

describe('Stepper', () => {
  describe('GIVEN a stepper at 2 with bounds 1 to 3', () => {
    describe('WHEN the increase button is pressed', () => {
      it('THEN onChange receives 3 and the light haptic fires', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const onChange = jest.fn();
        const { increase } = captureTheme().labels;
        renderWithTheme(
          <Stepper accessibilityLabel="Guests" value={2} onChange={onChange} min={1} max={3} />,
        );

        fireEvent.click(screen.getByRole('button', { name: new RegExp(increase) }));

        expect(onChange).toHaveBeenCalledWith(3);
        expect(haptics.light).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the decrease button is pressed', () => {
      it('THEN onChange receives 1', () => {
        const onChange = jest.fn();
        const { decrease } = captureTheme().labels;
        renderWithTheme(
          <Stepper accessibilityLabel="Guests" value={2} onChange={onChange} min={1} max={3} />,
        );

        fireEvent.click(screen.getByRole('button', { name: new RegExp(decrease) }));

        expect(onChange).toHaveBeenCalledWith(1);
      });
    });
  });

  describe('GIVEN a stepper at its maximum', () => {
    describe('WHEN the increase button is pressed', () => {
      it('THEN the button is disabled and nothing is reported', () => {
        const onChange = jest.fn();
        const { increase } = captureTheme().labels;
        renderWithTheme(
          <Stepper accessibilityLabel="Guests" value={3} onChange={onChange} min={1} max={3} />,
        );
        const button = screen.getByRole('button', { name: new RegExp(increase) });

        fireEvent.click(button);

        expect(button).toHaveAttribute('aria-disabled', 'true');
        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a stepper at the default minimum of 0', () => {
    describe('WHEN the decrease button is pressed', () => {
      it('THEN nothing is reported', () => {
        const onChange = jest.fn();
        const { decrease } = captureTheme().labels;
        renderWithTheme(<Stepper accessibilityLabel="Items" value={0} onChange={onChange} />);

        fireEvent.click(screen.getByRole('button', { name: new RegExp(decrease) }));

        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a decimal step', () => {
    describe('WHEN the value is increased from 0.2 by 0.1', () => {
      it('THEN the result is exactly 0.3', () => {
        const onChange = jest.fn();
        const { increase } = captureTheme().labels;
        renderWithTheme(
          <Stepper accessibilityLabel="Rate" value={0.2} onChange={onChange} step={0.1} max={1} />,
        );

        fireEvent.click(screen.getByRole('button', { name: new RegExp(increase) }));

        expect(onChange).toHaveBeenCalledWith(0.3);
      });
    });
  });

  describe('GIVEN a value formatter', () => {
    describe('WHEN the stepper is rendered', () => {
      it('THEN the formatted value is shown and announced with the name', () => {
        renderWithTheme(
          <Stepper
            accessibilityLabel="Weight"
            value={5}
            onChange={() => {}}
            formatValue={(value) => `${value} kg`}
          />,
        );

        expect(screen.getByText('5 kg')).toBeInTheDocument();
        expect(screen.getByLabelText('Weight: 5 kg')).toHaveAttribute('aria-live', 'polite');
      });
    });
  });

  describe('GIVEN a disabled stepper', () => {
    describe('WHEN either button is pressed', () => {
      it('THEN nothing is reported', () => {
        const onChange = jest.fn();
        const { increase, decrease } = captureTheme().labels;
        renderWithTheme(
          <Stepper accessibilityLabel="Guests" value={2} onChange={onChange} disabled />,
        );

        fireEvent.click(screen.getByRole('button', { name: new RegExp(increase) }));
        fireEvent.click(screen.getByRole('button', { name: new RegExp(decrease) }));

        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN translated and per-instance button labels', () => {
    describe('WHEN the stepper is rendered', () => {
      it('THEN the instance label wins and the other comes from the config', () => {
        renderWithTheme(
          <Stepper
            accessibilityLabel="Goście"
            value={2}
            onChange={() => {}}
            increaseAccessibilityLabel="Dodaj gościa"
            haptic={false}
          />,
          { config: { colorMode: 'light', labels: { decrease: 'Zmniejsz' } } },
        );

        expect(screen.getByRole('button', { name: 'Dodaj gościa' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Zmniejsz, Goście' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN two steppers on one screen', () => {
    describe('WHEN a screen reader lists the buttons', () => {
      it('THEN each button says which quantity it changes', () => {
        const { increase, decrease } = captureTheme().labels;
        renderWithTheme(
          <>
            <Stepper accessibilityLabel="Adults" value={2} onChange={() => {}} />
            <Stepper accessibilityLabel="Children" value={1} onChange={() => {}} />
          </>,
        );

        const names = screen
          .getAllByRole('button')
          .map((button) => button.getAttribute('aria-label'));
        expect(names).toEqual([
          `${decrease}, Adults`,
          `${increase}, Adults`,
          `${decrease}, Children`,
          `${increase}, Children`,
        ]);
      });
    });
  });

  describe('GIVEN a value with more decimals than the step', () => {
    describe('WHEN it is increased by a whole step', () => {
      it('THEN the fraction of the value is kept', () => {
        const onChange = jest.fn();
        renderWithTheme(
          <Stepper accessibilityLabel="Hours" value={0.5} onChange={onChange} step={1} />,
        );

        fireEvent.click(screen.getByRole('button', { name: /increase/i }));

        expect(onChange).toHaveBeenCalledWith(1.5);
      });
    });
  });

  describe('GIVEN a stepper on iOS, which has no live regions', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('WHEN the user presses increase and the app accepts the value', () => {
      it('THEN VoiceOver announces the new value once', () => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
        renderWithTheme(<ControlledStepper initial={1} />);

        fireEvent.click(screen.getByRole('button', { name: /increase/i }));

        expect(announce).toHaveBeenCalledTimes(1);
        expect(announce).toHaveBeenCalledWith('Guests: 2');
      });
    });

    describe('WHEN the app changes the value on its own', () => {
      it('THEN nothing is announced', () => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
        renderWithTheme(<ControlledStepper initial={1} />);

        fireEvent.click(screen.getByText('Reset to 5'));

        expect(screen.getByText('5')).toBeInTheDocument();
        expect(announce).not.toHaveBeenCalled();
      });
    });
  });
});
