import { fireEvent, screen, within } from '@testing-library/react';
import { Platform } from 'react-native';
import { PinInput } from '../../src/components/PinInput';
import { captureTheme, renderWithTheme } from '../test-utils';

const LABEL = 'Verification code';

function type(text: string) {
  fireEvent.change(screen.getByLabelText(LABEL), { target: { value: text } });
}

describe('PinInput', () => {
  describe('GIVEN an empty four-digit field', () => {
    describe('WHEN text with letters is entered', () => {
      it('THEN only the digits are reported', () => {
        const onChangeText = jest.fn();
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="" onChangeText={onChangeText} length={4} />,
        );

        type('1a2-3');

        expect(onChangeText).toHaveBeenCalledWith('123');
      });
    });

    describe('WHEN a longer code is pasted', () => {
      it('THEN it is cut to the field length and reported as complete', () => {
        const onChangeText = jest.fn();
        const onComplete = jest.fn();
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value=""
            onChangeText={onChangeText}
            onComplete={onComplete}
            length={4}
          />,
        );

        type('987654');

        expect(onChangeText).toHaveBeenCalledWith('9876');
        expect(onComplete).toHaveBeenCalledWith('9876');
      });
    });

    describe('WHEN fewer digits than the length are entered', () => {
      it('THEN onComplete is not called', () => {
        const onComplete = jest.fn();
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value=""
            onChangeText={() => {}}
            onComplete={onComplete}
            length={4}
          />,
        );

        type('12');

        expect(onComplete).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a field that already holds a complete code', () => {
    describe('WHEN one more digit is typed', () => {
      it('THEN no change is reported, because the code stays the same', () => {
        const onChangeText = jest.fn();
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="1234"
            onChangeText={onChangeText}
            length={4}
          />,
        );

        type('12345');

        expect(onChangeText).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the same code is reported again', () => {
      it('THEN onComplete does not fire a second time', () => {
        const onComplete = jest.fn();
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="1234"
            onChangeText={() => {}}
            onComplete={onComplete}
            length={4}
          />,
        );

        type('12345');

        expect(onComplete).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a field with two digits entered', () => {
    describe('WHEN the cells are drawn', () => {
      it('THEN each digit sits in its own cell and progress is exposed as the value', () => {
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="48"
            onChangeText={() => {}}
            length={4}
            testID="pin"
          />,
        );
        const cells = within(screen.getByTestId('pin-cells'));

        expect(cells.getByText('4')).toBeInTheDocument();
        expect(cells.getByText('8')).toBeInTheDocument();
        expect(screen.getByLabelText(LABEL)).toHaveAttribute(
          'aria-valuetext',
          captureTheme().labels.pinProgress(2, 4),
        );
      });
    });

    describe('WHEN the field is in secure mode', () => {
      it('THEN no digit is rendered as text', () => {
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="48"
            onChangeText={() => {}}
            length={4}
            secure
            testID="pin"
          />,
        );

        expect(screen.getByTestId('pin-cells')).toHaveTextContent('');
      });
    });
  });

  describe('GIVEN a field without an explicit length', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it draws the number of cells set in the tokens', () => {
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="" onChangeText={() => {}} testID="pin" />,
          { config: { colorMode: 'light', components: { pinInput: { defaultLength: 5 } } } },
        );

        expect(screen.getByTestId('pin-cells').children).toHaveLength(5);
      });
    });
  });

  describe('GIVEN the field on iOS', () => {
    describe('WHEN its style is inspected', () => {
      it('THEN it hides its text without zero opacity, which would block touches on iOS', () => {
        renderWithTheme(<PinInput accessibilityLabel={LABEL} value="12" onChangeText={() => {}} />);

        const field = screen.getByLabelText(LABEL);

        expect(field).toHaveStyle({ color: 'rgba(0, 0, 0, 0)' });
        expect(field.style.opacity).toBe('');
      });
    });
  });

  describe('GIVEN the field on Android', () => {
    describe('WHEN its style is inspected', () => {
      it('THEN it is faded out but not to zero, which would hide it from TalkBack', () => {
        jest.replaceProperty(Platform, 'OS', 'android');
        renderWithTheme(<PinInput accessibilityLabel={LABEL} value="12" onChangeText={() => {}} />);

        const field = screen.getByLabelText(LABEL);
        jest.restoreAllMocks();

        const opacity = Number(field.style.opacity);

        expect(opacity).toBeGreaterThan(0);
        expect(opacity).toBeLessThan(0.05);
        expect(field.style.color).toBe('');
      });
    });
  });

  describe('GIVEN the field on iOS or Android with two of four digits', () => {
    describe('WHEN a screen reader asks for its value', () => {
      it('THEN it hears how many digits are in', () => {
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="12" length={4} onChangeText={() => {}} />,
        );

        expect(screen.getByLabelText(LABEL)).toHaveAttribute(
          'aria-valuetext',
          '2 of 4 digits entered',
        );
      });
    });
  });

  describe('GIVEN the field in a browser', () => {
    describe('WHEN its attributes are inspected', () => {
      it('THEN it has no value text, which ARIA does not allow on a text box', () => {
        jest.replaceProperty(Platform, 'OS', 'web');
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="12" length={4} onChangeText={() => {}} />,
        );

        const field = screen.getByLabelText(LABEL);
        jest.restoreAllMocks();

        expect(field).not.toHaveAttribute('aria-valuetext');
      });
    });
  });

  describe('GIVEN an app that reads from right to left', () => {
    describe('WHEN the digits are drawn', () => {
      it('THEN they still run from left to right, as numbers do', () => {
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="12" onChangeText={() => {}} testID="pin" />,
        );

        expect(screen.getByTestId('pin-cells')).toHaveStyle({ direction: 'ltr' });
      });
    });

    describe('WHEN the app runs in a browser', () => {
      it('THEN an attribute keeps the order, because React Native Web rejects the style', () => {
        jest.replaceProperty(Platform, 'OS', 'web');
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="12" onChangeText={() => {}} testID="pin" />,
        );

        const cells = screen.getByTestId('pin-cells');
        jest.restoreAllMocks();

        expect(cells).toHaveAttribute('dir', 'ltr');
        expect(cells.style.direction).toBe('');
      });
    });
  });

  describe('GIVEN a disabled field', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the text field cannot be edited', () => {
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="" onChangeText={() => {}} disabled />,
        );

        expect(screen.getByLabelText(LABEL)).toBeDisabled();
      });
    });
  });

  describe('GIVEN an invalid field that has focus', () => {
    describe('WHEN the cells are drawn', () => {
      it('THEN every cell uses the error color, including the active one', () => {
        const { error } = captureTheme().colors;
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="4"
            onChangeText={() => {}}
            length={2}
            invalid
            testID="pin"
          />,
        );

        fireEvent.focus(screen.getByLabelText(LABEL));
        const [filled, active] = Array.from(screen.getByTestId('pin-cells').children);

        expect(filled).toHaveStyle({ borderColor: error });
        expect(active).toHaveStyle({ borderColor: error });
      });
    });
  });

  describe('GIVEN a six-digit field', () => {
    describe('WHEN a code formatted with a space or a hyphen is pasted', () => {
      it.each(['123 456', '123-456', ' 123\u00a0456 ', '١٢٣ ٤٥٦'])(
        'THEN every digit arrives (%s)',
        (pasted) => {
          const onChangeText = jest.fn();
          const onComplete = jest.fn();
          renderWithTheme(
            <PinInput
              accessibilityLabel={LABEL}
              value=""
              onChangeText={onChangeText}
              onComplete={onComplete}
              length={6}
            />,
          );

          type(pasted);

          expect(onChangeText).toHaveBeenCalledWith('123456');
          expect(onComplete).toHaveBeenCalledWith('123456');
        },
      );
    });

    describe('WHEN the text field is inspected', () => {
      it('THEN the platform does not cut the text before the separators are removed', () => {
        renderWithTheme(
          <PinInput accessibilityLabel={LABEL} value="" onChangeText={() => {}} length={6} />,
        );

        expect(screen.getByLabelText(LABEL)).not.toHaveAttribute('maxlength');
      });
    });
  });
  describe('GIVEN digits drawn in the cells', () => {
    describe('WHEN the accessibility tree is read on web', () => {
      it('THEN the cells are hidden, so the code is not read a second time', () => {
        renderWithTheme(
          <PinInput
            accessibilityLabel={LABEL}
            value="48"
            onChangeText={() => {}}
            length={4}
            testID="pin"
          />,
        );

        expect(screen.getByTestId('pin-cells')).toHaveAttribute('aria-hidden', 'true');
      });
    });
  });
});
