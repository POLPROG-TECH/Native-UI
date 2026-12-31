import { screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { Platform, TextInput } from 'react-native';
import { Field, type FieldControlProps } from '../../src/components/Field';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import { Input } from '../../src/components/Input';
import { PinInput } from '../../src/components/PinInput';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import { Slider } from '../../src/components/Slider';
import { Stepper } from '../../src/components/Stepper';
import { renderWithTheme } from '../test-utils';

const CONTROLS: [string, (props: FieldControlProps) => ReactNode, () => HTMLElement][] = [
  [
    'Slider',
    (props) => <Slider {...props} value={0} onValueChange={() => {}} />,
    () => screen.getByLabelText('Level'),
  ],
  [
    'SegmentedControl',
    (props) => (
      <SegmentedControl
        {...props}
        value="a"
        options={[{ value: 'a', label: 'A' }]}
        onChange={() => {}}
      />
    ),
    () => screen.getByRole('radiogroup'),
  ],
  [
    'PinInput',
    (props) => <PinInput {...props} value="" onChangeText={() => {}} />,
    () => screen.getByRole('textbox'),
  ],
  [
    'Stepper',
    (props) => <Stepper {...props} value={1} onChange={() => {}} />,
    () => screen.getByRole('button', { name: /increase/i }),
  ],
];

describe('Field', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN a control with a hint and an error', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the texts are visible and the control is named by label, requirement and error', () => {
        renderWithTheme(
          <Field label="Code" hint="From the letter" error="Too short" required>
            {(controlProps) => <TextInput {...controlProps} testID="control" />}
          </Field>,
        );

        expect(screen.getByText('From the letter')).toBeInTheDocument();
        expect(screen.getByRole('alert')).toHaveTextContent('Too short');
        expect(screen.getByTestId('control')).toHaveAccessibleName('Code, required, Too short');
      });
    });
  });

  describe('GIVEN a control of the library in a browser', () => {
    describe('WHEN a Field with a hint wraps it', () => {
      it.each(CONTROLS)('THEN %s is described by the hint', (_name, renderControl, find) => {
        Platform.OS = 'web';
        renderWithTheme(
          <Field label="Level" hint="Applies to all rooms">
            {renderControl}
          </Field>,
        );

        expect(find()).toHaveAccessibleDescription('Applies to all rooms');
      });
    });
  });

  describe('GIVEN a date field with a hint in a browser', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the trigger is described by the hint', () => {
        Platform.OS = 'web';
        renderWithTheme(
          <DatePickerInput
            label="Due"
            hint="A working day"
            value=""
            onChange={() => {}}
            testID="due"
          />,
        );

        expect(screen.getByTestId('due-trigger')).toHaveAccessibleDescription('A working day');
      });
    });
  });

  describe('GIVEN two fields in a browser', () => {
    describe('WHEN their hints are looked up from the controls', () => {
      it('THEN each control points at its own hint', () => {
        Platform.OS = 'web';
        renderWithTheme(
          <>
            <Input label="First" hint="One" testID="first" />
            <Input label="Second" hint="Two" testID="second" />
          </>,
        );

        expect(screen.getByTestId('first')).toHaveAccessibleDescription('One');
        expect(screen.getByTestId('second')).toHaveAccessibleDescription('Two');
      });
    });
  });

  describe('GIVEN a field without a hint in a browser', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the control does not point at a text that is not there', () => {
        Platform.OS = 'web';
        renderWithTheme(<Input label="Name" testID="name" />);

        expect(screen.getByTestId('name')).not.toHaveAttribute('aria-describedby');
      });
    });
  });
});
