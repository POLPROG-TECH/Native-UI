import { Dimensions, StyleSheet } from 'react-native';
import { TextArea } from '../../src/components/TextArea';
import { act, captureTheme, renderWithTheme, screen, userEvent } from './test-utils';

function setSystemFontScale(fontScale: number) {
  const window = { width: 390, height: 844, scale: 3, fontScale };

  return act(() => Dimensions.set({ window, screen: window }));
}

function roomForText(): number {
  const { style } = screen.getByLabelText('Notes').props;
  const { minHeight, paddingVertical, borderWidth } = StyleSheet.flatten(style);

  return minHeight - 2 * (paddingVertical + borderWidth);
}

describe('TextArea (real React Native renderer)', () => {
  describe('GIVEN a labelled text area', () => {
    describe('WHEN the user types into it', () => {
      it('THEN the field is named by its label and reports the text', async () => {
        const onChangeText = jest.fn();
        const user = userEvent.setup();
        await renderWithTheme(<TextArea label="Notes" onChangeText={onChangeText} />);

        await user.type(screen.getByLabelText('Notes'), 'Call back');

        expect(onChangeText).toHaveBeenLastCalledWith('Call back');
      });
    });
  });

  describe('GIVEN a phone whose user made the system font 1.5 times larger', () => {
    const original = Dimensions.get('window');

    beforeEach(() => setSystemFontScale(1.5));

    afterEach(() => act(() => Dimensions.set({ window: original, screen: original })));

    describe('WHEN a text area of four lines is drawn', () => {
      it.each([
        ['the system size', {}, 1.5],
        ['the usual size when the app turns scaling off', { allowFontScaling: false }, 1],
        ['the limit of the app when the system exceeds it', { maxFontSizeMultiplier: 1.2 }, 1.2],
        ['the system size below the limit', { maxFontSizeMultiplier: 2 }, 1.5],
        ['the system size when 0 lifts the limit', { maxFontSizeMultiplier: 0 }, 1.5],
      ])('THEN it has room for four lines at %s', async (_size, scaling, scale) => {
        const { lineHeight } = (await captureTheme()).typography.body;

        await renderWithTheme(<TextArea label="Notes" lines={4} {...scaling} />);

        expect(roomForText()).toBeCloseTo(4 * lineHeight * scale);
      });
    });

    describe('WHEN the user enlarges the font further while the field is open', () => {
      it('THEN the field grows with its text', async () => {
        await renderWithTheme(<TextArea label="Notes" lines={4} />);
        const before = roomForText();

        await setSystemFontScale(3);

        expect(roomForText()).toBeCloseTo(2 * before);
      });
    });
  });

  describe('GIVEN a text area with an error', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the error is part of the accessible name and visible', async () => {
        await renderWithTheme(<TextArea label="Notes" error="Too long" />);

        expect(screen.getByLabelText('Notes, Too long')).toBeOnTheScreen();
        expect(screen.getByText('Too long')).toBeOnTheScreen();
      });
    });
  });
});
