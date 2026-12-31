import { Field } from '../../src/components/Field';
import { PinInput } from '../../src/components/PinInput';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import { Slider } from '../../src/components/Slider';
import { Stepper } from '../../src/components/Stepper';
import { renderWithTheme, screen } from './test-utils';

const HINT = 'Applies to all rooms';

describe('Field (real React Native renderer)', () => {
  describe('GIVEN controls of the library with a hint around them', () => {
    describe('WHEN a screen reader reaches them', () => {
      it('THEN each reads the hint after its name', async () => {
        await renderWithTheme(
          <>
            <Field label="Volume" hint={HINT}>
              {(props) => <Slider {...props} value={0} onValueChange={() => {}} />}
            </Field>
            <Field label="Code" hint={HINT}>
              {(props) => <PinInput {...props} value="" onChangeText={() => {}} />}
            </Field>
            <Field label="Mode" hint={HINT}>
              {(props) => (
                <SegmentedControl
                  {...props}
                  value="a"
                  options={[{ value: 'a', label: 'A' }]}
                  onChange={() => {}}
                />
              )}
            </Field>
            <Field label="Guests" hint={HINT}>
              {(props) => <Stepper {...props} value={2} onChange={() => {}} />}
            </Field>
          </>,
        );

        ['Volume', 'Code', 'Mode', 'Guests: 2'].forEach((name) => {
          expect(screen.getByLabelText(name)).toHaveProp('accessibilityHint', HINT);
        });
      });
    });
  });
});
