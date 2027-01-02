import { withRepeat } from 'react-native-reanimated';
import { PinCaret, PinRing } from '../../src/components/pinInput/PinFocus';
import {
  animatedStyleMock,
  captureTheme,
  renderWithTheme,
  settledStyles,
  WITHOUT_MOTION,
} from '../test-utils';

describe('PinRing', () => {
  const ringOf = (props: { isShown: boolean; invalid: boolean }) => {
    animatedStyleMock().mockClear();
    const { container, unmount } = renderWithTheme(<PinRing {...props} />);
    const { borderColor } = container.querySelector('div')?.style ?? {};
    const [motion] = settledStyles();
    unmount();

    return { borderColor, motion };
  };

  describe('GIVEN the cell that waits for a digit', () => {
    describe('WHEN the ring is drawn', () => {
      it('THEN it closes around the cell', () => {
        expect(ringOf({ isShown: true, invalid: false }).motion).toEqual({
          opacity: 1,
          transform: [{ scale: 1 }],
        });
      });
    });
  });

  describe('GIVEN a cell that waits for nothing', () => {
    describe('WHEN it is drawn', () => {
      it('THEN there is no ring that could widen the screen', () => {
        const { container } = renderWithTheme(<PinRing isShown={false} invalid={false} />);

        expect(container).toBeEmptyDOMElement();
      });
    });
  });

  describe('GIVEN a wrong code', () => {
    describe('WHEN the ring is drawn', () => {
      it('THEN it has another color than for a code nobody has checked', () => {
        const [wrong, unchecked] = [true, false].map(
          (invalid) => ringOf({ isShown: true, invalid }).borderColor,
        );

        expect(wrong).not.toBe(unchecked);
      });
    });
  });
});

describe('PinCaret', () => {
  beforeEach(() => {
    jest.mocked(withRepeat).mockClear();
  });

  describe('GIVEN an empty cell that waits for a digit', () => {
    describe('WHEN the caret is drawn', () => {
      it('THEN it blinks without an end', () => {
        const { caretWidth, caretHeight } = captureTheme().components.pinInput;
        const { container } = renderWithTheme(<PinCaret />);

        expect(container.querySelector('div')).toHaveStyle({
          width: `${caretWidth}px`,
          height: `${caretHeight}px`,
        });
        expect(withRepeat).toHaveBeenCalledWith(0, -1, true);
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN the caret is drawn', () => {
      it('THEN it stays lit', () => {
        renderWithTheme(<PinCaret />, WITHOUT_MOTION);

        expect(withRepeat).not.toHaveBeenCalled();
      });
    });
  });
});
