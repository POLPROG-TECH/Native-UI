import { Pressable, Text } from 'react-native';
import { useFocusRing } from '../../src/hooks';
import { captureTheme, fireEvent, renderWithTheme, screen } from './test-utils';

const LABEL = 'Open';

interface FocusableProps {
  onFocus: () => void;
  onBlur: () => void;
}

function Focusable({ onFocus, onBlur }: FocusableProps) {
  const { focusProps, focusRingStyle, isFocusVisible } = useFocusRing(onFocus, onBlur);

  return (
    <Pressable {...focusProps} accessibilityRole="button" style={focusRingStyle} testID={LABEL}>
      <Text>{String(isFocusVisible)}</Text>
    </Pressable>
  );
}

describe('useFocusRing', () => {
  describe('GIVEN a control of the app on a device with a keyboard', () => {
    describe('WHEN it gets the focus and loses it', () => {
      it('THEN the themed ring follows the focus and the handlers of the app still run', async () => {
        const theme = await captureTheme();
        const ring = {
          outlineWidth: theme.components.focusRing.width,
          outlineOffset: theme.components.focusRing.offset,
          outlineColor: theme.components.focusRing.color ?? theme.colors.primaryText,
        };
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        await renderWithTheme(<Focusable onFocus={onFocus} onBlur={onBlur} />);

        await fireEvent(screen.getByTestId(LABEL), 'focus');
        expect(screen.getByTestId(LABEL)).toHaveStyle(ring);
        expect(screen.getByText('true')).toBeOnTheScreen();

        await fireEvent(screen.getByTestId(LABEL), 'blur');
        expect(screen.getByTestId(LABEL)).not.toHaveStyle(ring);
        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
      });
    });
  });
});
