import { fireEvent, screen } from '@testing-library/react';
import { Button } from '../../src/components/Button';
import { BUTTON_SIZE, BUTTON_VARIANT, type ButtonVariant } from '../../src/components/button/types';
import type { ColorScheme } from '../../src/tokens/colors';
import { FONT_WEIGHT } from '../../src/tokens/fonts';
import {
  captureTheme,
  clickTwice,
  css,
  px,
  renderWithTheme,
  TRANSPARENT,
  typeface,
} from '../test-utils';

const noop = () => {};

const VARIANT_COLORS: Record<ButtonVariant, (colors: ColorScheme) => [string, string]> = {
  primary: (colors) => [colors.primary, colors.onPrimary],
  secondary: (colors) => [colors.primaryLight, colors.primaryText],
  outline: (colors) => [TRANSPARENT, colors.textPrimary],
  ghost: (colors) => [TRANSPARENT, colors.primaryText],
  danger: (colors) => [colors.error, colors.onError],
};

describe('Button', () => {
  describe('GIVEN a Button with only a title', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is a button that shows its title and is named by it', () => {
        renderWithTheme(<Button title="Save Changes" onPress={noop} />);

        expect(screen.getByRole('button', { name: 'Save Changes' })).toHaveTextContent(
          'Save Changes',
        );
      });
    });
  });

  describe('GIVEN each Button variant', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(BUTTON_VARIANT))(
        'THEN its fill and its label have the colors of that variant (%s)',
        (variant) => {
          const [fill, ink] = VARIANT_COLORS[variant](captureTheme().colors);

          renderWithTheme(<Button title="Pay" variant={variant} onPress={noop} />);

          expect(screen.getByRole('button')).toHaveStyle({ backgroundColor: fill });
          expect(screen.getByText('Pay')).toHaveStyle({ color: ink });
        },
      );

      it('THEN only outline has a border, which tells it from ghost', () => {
        const { border } = captureTheme().colors;
        const { outlineBorderWidth } = captureTheme().components.button;

        renderWithTheme(
          <>
            <Button title="Outline" variant="outline" onPress={noop} />
            <Button title="Ghost" variant="ghost" onPress={noop} />
          </>,
        );

        expect(screen.getByRole('button', { name: 'Outline' })).toHaveStyle(
          css({ borderColor: border, borderWidth: px(outlineBorderWidth) }),
        );
        expect(screen.getByRole('button', { name: 'Ghost' }).style.borderWidth).toBe('');
      });
    });

    describe('WHEN the variant is left out', () => {
      it('THEN it is the primary one', () => {
        const { primary } = captureTheme().colors;

        renderWithTheme(<Button title="Pay" onPress={noop} />);

        expect(screen.getByRole('button')).toHaveStyle({ backgroundColor: primary });
      });
    });
  });

  describe('GIVEN each Button size', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(BUTTON_SIZE))(
        'THEN its height and padding come from the token of that size (%s)',
        (size) => {
          const tokens = captureTheme().components.button[size];

          renderWithTheme(<Button title="Pay" size={size} onPress={noop} />);

          expect(screen.getByRole('button')).toHaveStyle({
            minHeight: px(tokens.minHeight),
            paddingTop: px(tokens.paddingVertical),
            paddingLeft: px(tokens.paddingHorizontal),
          });
        },
      );

      it.each([
        { size: BUTTON_SIZE.sm, variant: 'labelSmall' },
        { size: BUTTON_SIZE.md, variant: 'label' },
        { size: BUTTON_SIZE.lg, variant: 'bodyLarge' },
      ] as const)('THEN its label grows with it ($size is $variant)', ({ size, variant }) => {
        const { typography } = captureTheme();

        renderWithTheme(<Button title="Pay" size={size} onPress={noop} />);

        expect(screen.getByText('Pay')).toHaveStyle({
          ...typeface(typography[variant]),
          fontWeight: FONT_WEIGHT.semiBold,
        });
      });
    });

    describe('WHEN the size is left out', () => {
      it('THEN it is the medium one', () => {
        const { minHeight } = captureTheme().components.button.md;

        renderWithTheme(<Button title="Pay" onPress={noop} />);

        expect(screen.getByRole('button')).toHaveStyle({ minHeight: px(minHeight) });
      });
    });
  });

  describe('GIVEN a Button configured with loading enabled', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the title stays mounted for a stable width but is invisible, and a spinner is drawn over it', () => {
        renderWithTheme(<Button title="Loading" onPress={noop} loading />);

        expect(screen.getByText('Loading').parentElement).toHaveStyle({ opacity: 0 });
        expect(screen.getByRole('progressbar', { hidden: true })).toBeInTheDocument();
      });

      it('THEN the button itself reports that it is busy, and the spinner is not a second control', () => {
        renderWithTheme(<Button title="Loading" onPress={noop} loading />);

        expect(screen.getByRole('button', { name: 'Loading' })).toHaveAttribute(
          'aria-busy',
          'true',
        );
        expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Button that cannot be used', () => {
    describe('WHEN it is clicked', () => {
      it.each([
        { reason: 'disabled', props: { disabled: true } },
        { reason: 'loading', props: { loading: true } },
      ])('THEN it is announced as disabled and onPress stays silent ($reason)', ({ props }) => {
        const onPress = jest.fn();
        renderWithTheme(<Button title="Pay" onPress={onPress} {...props} />);
        const button = screen.getByRole('button');

        fireEvent.click(button);

        expect(button).toHaveAttribute('aria-disabled', 'true');
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a Button in a wide container', () => {
    describe('WHEN fullWidth is set', () => {
      it('THEN it fills the container, while a plain one keeps the width of its content', () => {
        renderWithTheme(
          <>
            <Button title="Wide" onPress={noop} fullWidth />
            <Button title="Plain" onPress={noop} />
          </>,
        );

        expect(screen.getByRole('button', { name: 'Wide' })).toHaveStyle({ width: '100%' });
        expect(screen.getByRole('button', { name: 'Plain' }).style.width).toBe('');
      });
    });
  });

  describe('GIVEN a Button with elements around its title', () => {
    describe('WHEN it is rendered', () => {
      it('THEN an icon comes before the title', () => {
        renderWithTheme(<Button title="Rate" onPress={noop} icon={<span>★</span>} />);

        expect(screen.getByRole('button')).toHaveTextContent('★Rate');
      });

      it('THEN renderLeft takes the place of the icon and renderRight comes last', () => {
        renderWithTheme(
          <Button
            title="Go"
            onPress={noop}
            icon={<span>★</span>}
            renderLeft={() => <span>L</span>}
            renderRight={() => <span>R</span>}
          />,
        );

        expect(screen.getByRole('button').textContent).toBe('LGoR');
      });
    });
  });

  describe('GIVEN a Button that is pressed twice', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    const countPresses = (pauseMs: number) => {
      const onPress = jest.fn();
      renderWithTheme(<Button title="Pay" onPress={onPress} />);
      clickTwice(screen.getByRole('button'), pauseMs);

      return onPress.mock.calls.length;
    };

    describe('WHEN the second press comes within the time of the token', () => {
      it('THEN it is ignored as an accidental double tap', () => {
        const { debounceMs } = captureTheme().components.button;

        expect(countPresses(debounceMs - 1)).toBe(1);
      });
    });

    describe('WHEN the second press comes later', () => {
      it('THEN both count', () => {
        const { debounceMs } = captureTheme().components.button;

        expect(countPresses(debounceMs)).toBe(2);
      });
    });
  });
});
