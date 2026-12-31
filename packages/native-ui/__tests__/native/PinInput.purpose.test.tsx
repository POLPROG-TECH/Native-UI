import { PIN_INPUT_PURPOSE, PinInput } from '../../src/components/PinInput';
import { renderWithTheme, screen } from './test-utils';

describe('PinInput purpose (real React Native renderer)', () => {
  describe('GIVEN a masked one-time code', () => {
    describe('WHEN no purpose is set', () => {
      it('THEN the system still offers the code from the message', async () => {
        await renderWithTheme(
          <PinInput accessibilityLabel="Code" value="" onChangeText={() => {}} secure />,
        );

        const field = screen.getByLabelText('Code');

        expect(field).toHaveProp('textContentType', 'oneTimeCode');
        expect(field).toHaveProp('autoComplete', 'one-time-code');
        expect(field).toHaveProp('secureTextEntry', true);
      });
    });
  });

  describe('GIVEN a PIN the user knows', () => {
    describe('WHEN purpose is pin', () => {
      it('THEN nothing is suggested or saved, and hiding the digits stays a separate choice', async () => {
        await renderWithTheme(
          <PinInput
            accessibilityLabel="PIN"
            value="12"
            onChangeText={() => {}}
            purpose={PIN_INPUT_PURPOSE.pin}
          />,
        );

        const field = screen.getByLabelText('PIN');

        expect(field).toHaveProp('textContentType', 'none');
        expect(field).toHaveProp('autoComplete', 'off');
        expect(field).toHaveProp('importantForAutofill', 'no');
        expect(field).not.toHaveProp('secureTextEntry', true);
      });
    });
  });

  describe('GIVEN masked digits', () => {
    describe('WHEN a screen reader describes the field', () => {
      it('THEN it hears how many there are, not which', async () => {
        await renderWithTheme(
          <PinInput accessibilityLabel="PIN" value="47" onChangeText={() => {}} secure />,
        );

        const field = screen.getByLabelText('PIN');

        expect(field).toHaveAccessibilityValue({ text: '2 of 6 digits entered' });
        expect(field).toHaveAccessibleName('PIN');
      });
    });
  });
});
