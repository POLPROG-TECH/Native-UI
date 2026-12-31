import { screen, fireEvent } from '@testing-library/react';
import { Chip, ChipGroup, type ChipProps } from '../../src/components/Chip';
import {
  CHIP_SHAPE,
  CHIP_SIZE,
  CHIP_VARIANT,
  type ChipVariant,
} from '../../src/components/chip/types';
import type { ColorScheme } from '../../src/tokens/colors';
import { FONT_WEIGHT } from '../../src/tokens/fonts';
import { captureTheme, px, renderWithTheme, TRANSPARENT, typeface } from '../test-utils';

const SELECTED_COLORS: Record<ChipVariant, (colors: ColorScheme) => [string, string]> = {
  solid: (colors) => [colors.primary, colors.onPrimary],
  soft: (colors) => [colors.primaryLight, colors.primaryText],
  outline: (colors) => [TRANSPARENT, colors.primaryText],
};

function renderChip(props: Partial<ChipProps> = {}) {
  renderWithTheme(<Chip label="Travel" {...props} />);

  return screen.getByRole('button', { name: 'Travel' });
}

describe('Chip', () => {
  describe('GIVEN a Chip with a mocked onPress callback', () => {
    describe('WHEN the chip is clicked', () => {
      it('THEN onPress is called exactly once', () => {
        const onPress = jest.fn();

        fireEvent.click(renderChip({ onPress }));

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a disabled Chip with a mocked onPress', () => {
    describe('WHEN the chip is clicked', () => {
      it('THEN it looks dimmed and onPress is never invoked', () => {
        const onPress = jest.fn();
        const chip = renderChip({ onPress, disabled: true });

        fireEvent.click(chip);

        expect(chip).toHaveStyle({ opacity: captureTheme().opacity.disabled });
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a Chip with an icon', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the icon comes before the label', () => {
        expect(renderChip({ icon: '🔥' })).toHaveTextContent('🔥Travel');
      });

      it('THEN renderIcon takes the place of the icon', () => {
        const chip = renderChip({ icon: '★', renderIcon: () => <span>custom</span> });

        expect(chip.textContent).toBe('customTravel');
      });
    });
  });

  describe('GIVEN each Chip shape', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { shape: CHIP_SHAPE.pill, radius: 'full' },
        { shape: CHIP_SHAPE.rounded, radius: 'lg' },
        { shape: CHIP_SHAPE.square, radius: 'sm' },
      ] as const)('THEN a $shape chip has the $radius corner radius', ({ shape, radius }) => {
        const { borderRadius } = captureTheme();

        expect(renderChip({ shape })).toHaveStyle({ borderRadius: px(borderRadius[radius]) });
      });
    });

    describe('WHEN the shape is left out', () => {
      it('THEN it is a pill', () => {
        const { full } = captureTheme().borderRadius;

        expect(renderChip()).toHaveStyle({ borderRadius: px(full) });
      });
    });
  });

  describe('GIVEN each Chip variant', () => {
    describe('WHEN the chip is selected', () => {
      it.each(Object.values(CHIP_VARIANT))(
        'THEN its fill and its bolder label have the accent colors of that variant (%s)',
        (variant) => {
          const [fill, ink] = SELECTED_COLORS[variant](captureTheme().colors);

          const chip = renderChip({ variant, selected: true });

          expect(chip).toHaveStyle({ backgroundColor: fill });
          expect(screen.getByText('Travel')).toHaveStyle({
            color: ink,
            fontWeight: FONT_WEIGHT.semiBold,
          });
        },
      );
    });

    describe('WHEN the chip is not selected', () => {
      it.each(Object.values(CHIP_VARIANT))('THEN it is neutral and lighter (%s)', (variant) => {
        const { surfaceSecondary, textPrimary } = captureTheme().colors;

        const chip = renderChip({ variant });

        expect(chip).toHaveStyle({ backgroundColor: surfaceSecondary });
        expect(screen.getByText('Travel')).toHaveStyle({
          color: textPrimary,
          fontWeight: FONT_WEIGHT.medium,
        });
      });
    });
  });

  describe('GIVEN an outline Chip', () => {
    describe('WHEN the selection changes', () => {
      it.each([true, false])(
        'THEN its border keeps its width, so the row does not move (selected %s)',
        (selected) => {
          const { outlineBorderWidth } = captureTheme().components.chip;

          const chip = renderChip({ variant: 'outline', selected });

          expect(chip.style.borderWidth).toBe(px(outlineBorderWidth));
        },
      );
    });
  });

  describe('GIVEN each Chip size', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { size: CHIP_SIZE.sm, variant: 'labelSmall' },
        { size: CHIP_SIZE.md, variant: 'label' },
      ] as const)(
        'THEN its height, padding and label come from that size ($size)',
        ({ size, variant }) => {
          const { components, typography } = captureTheme();
          const tokens = components.chip[size];

          const chip = renderChip({ size });

          expect(chip).toHaveStyle({
            minHeight: px(tokens.minHeight),
            paddingTop: px(tokens.paddingVertical),
            paddingLeft: px(tokens.paddingHorizontal),
          });
          expect(screen.getByText('Travel')).toHaveStyle({
            ...typeface(typography[variant]),
            fontWeight: FONT_WEIGHT.medium,
          });
        },
      );
    });

    describe('WHEN the size is left out', () => {
      it('THEN it keeps the full touch target of md', () => {
        const { minHeight } = captureTheme().components.chip.md;

        expect(renderChip()).toHaveStyle({ minHeight: px(minHeight) });
      });
    });
  });
});

describe('ChipGroup', () => {
  describe('GIVEN a ChipGroup wrapping two Chips', () => {
    describe('WHEN the composition is rendered inside a theme provider', () => {
      it('THEN the chips stand in a row that wraps, with the group gap between them', () => {
        const { groupGap } = captureTheme().components.chip;

        renderWithTheme(
          <ChipGroup testID="group">
            <Chip label="One" />
            <Chip label="Two" />
          </ChipGroup>,
        );

        const group = screen.getByTestId('group');
        expect(group).toHaveTextContent('OneTwo');
        expect(group).toHaveStyle({
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: px(groupGap),
        });
      });
    });
  });
});
