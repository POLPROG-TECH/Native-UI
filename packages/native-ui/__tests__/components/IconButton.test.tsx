import { screen, fireEvent } from '@testing-library/react';
import { IconButton, type IconButtonProps } from '../../src/components/IconButton';
import {
  ICON_BUTTON_SIZE,
  ICON_BUTTON_VARIANT,
  type IconButtonVariant,
} from '../../src/components/iconButton/types';
import type { ColorScheme } from '../../src/tokens/colors';
import { captureTheme, clickTwice, px, renderWithTheme, TRANSPARENT } from '../test-utils';

const VARIANT_FILL: Record<IconButtonVariant, (colors: ColorScheme) => string> = {
  default: (colors) => colors.surfaceSecondary,
  primary: (colors) => colors.primaryLight,
  ghost: () => TRANSPARENT,
  danger: (colors) => colors.errorLight,
};

function renderIconButton(props: Partial<IconButtonProps> = {}) {
  renderWithTheme(
    <IconButton
      icon={<span>★</span>}
      accessibilityLabel="Favourite"
      onPress={() => {}}
      {...props}
    />,
  );

  return screen.getByRole('button', { name: 'Favourite' });
}

describe('IconButton', () => {
  describe('GIVEN an IconButton with an icon and an accessibility label', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the icon is drawn inside a button with that name', () => {
        expect(renderIconButton()).toHaveTextContent('★');
      });
    });
  });

  describe('GIVEN an IconButton that is pressed twice', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    const countPresses = (pauseMs: number) => {
      const onPress = jest.fn();
      clickTwice(renderIconButton({ onPress }), pauseMs);

      return onPress.mock.calls.length;
    };

    describe('WHEN the second press comes within the time of the token', () => {
      it('THEN it is ignored as an accidental double tap', () => {
        const { debounceMs } = captureTheme().components.iconButton;

        expect(countPresses(debounceMs - 1)).toBe(1);
      });
    });

    describe('WHEN the second press comes later', () => {
      it('THEN both count', () => {
        const { debounceMs } = captureTheme().components.iconButton;

        expect(countPresses(debounceMs)).toBe(2);
      });
    });
  });

  describe('GIVEN a disabled IconButton with a mocked onPress', () => {
    describe('WHEN the button is clicked', () => {
      it('THEN it is announced as disabled, looks dimmed and onPress is never invoked', () => {
        const onPress = jest.fn();
        const button = renderIconButton({ onPress, disabled: true });

        fireEvent.click(button);

        expect(button).toHaveAttribute('aria-disabled', 'true');
        expect(button).toHaveStyle({ opacity: captureTheme().opacity.disabled });
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN each IconButton variant', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(ICON_BUTTON_VARIANT))(
        'THEN it has the fill of that variant (%s)',
        (variant) => {
          const fill = VARIANT_FILL[variant](captureTheme().colors);

          expect(renderIconButton({ variant })).toHaveStyle({ backgroundColor: fill });
        },
      );
    });

    describe('WHEN the variant is left out', () => {
      it('THEN it has the neutral fill', () => {
        const { surfaceSecondary } = captureTheme().colors;

        expect(renderIconButton()).toHaveStyle({ backgroundColor: surfaceSecondary });
      });
    });
  });

  describe('GIVEN each IconButton size', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(ICON_BUTTON_SIZE))(
        'THEN it is a circle with the diameter of that size (%s)',
        (size) => {
          const diameter = captureTheme().components.iconButton[size];

          expect(renderIconButton({ size })).toHaveStyle({
            width: px(diameter),
            height: px(diameter),
            borderRadius: px(diameter / 2),
          });
        },
      );
    });

    describe('WHEN the size is left out', () => {
      it('THEN it has the medium diameter', () => {
        const diameter = captureTheme().components.iconButton.md;

        expect(renderIconButton()).toHaveStyle({ width: px(diameter) });
      });
    });
  });
});
