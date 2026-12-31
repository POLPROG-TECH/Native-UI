import { screen } from '@testing-library/react';
import { StatTile, type StatTileProps } from '../../src/components/StatTile';
import {
  STAT_TILE_ALIGN,
  STAT_TILE_SIZE,
  STAT_TILE_TONE,
} from '../../src/components/statTile/types';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

function renderTile(props: Partial<StatTileProps> = {}) {
  renderWithTheme(<StatTile label="TIME" value="01:24" testID="tile" {...props} />);

  return { tile: screen.getByTestId('tile'), value: screen.getByText('01:24') };
}

describe('StatTile', () => {
  describe('GIVEN a StatTile with a label, a value and a caption', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN a quiet label stands above the value and the caption below it', () => {
        const { colors, components, typography } = captureTheme();

        const { tile } = renderTile({ caption: 'new record' });

        expect(tile).toHaveTextContent('TIME01:24new record');
        expect(screen.getByText('TIME')).toHaveStyle({
          ...typeface(typography.overline),
          color: colors.textTertiary,
        });
        expect(screen.getByText('new record')).toHaveStyle({
          ...typeface(typography.caption),
          color: colors.textSecondary,
          marginTop: px(components.statTile.captionMarginTop),
        });
      });
    });
  });

  describe('GIVEN each StatTile tone', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { tone: STAT_TILE_TONE.neutral, color: 'textPrimary' },
        { tone: STAT_TILE_TONE.primary, color: 'primaryText' },
        { tone: STAT_TILE_TONE.success, color: 'successText' },
        { tone: STAT_TILE_TONE.warning, color: 'warningText' },
        { tone: STAT_TILE_TONE.error, color: 'errorText' },
      ] as const)('THEN a $tone value has the color $color', ({ tone, color }) => {
        const { colors } = captureTheme();

        expect(renderTile({ tone }).value).toHaveStyle({ color: colors[color] });
      });
    });
  });

  describe('GIVEN each StatTile size', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { size: STAT_TILE_SIZE.sm, mono: true, variant: 'monoSmall' },
        { size: STAT_TILE_SIZE.md, mono: true, variant: 'mono' },
        { size: STAT_TILE_SIZE.lg, mono: true, variant: 'monoLarge' },
        { size: STAT_TILE_SIZE.sm, mono: false, variant: 'title' },
        { size: STAT_TILE_SIZE.md, mono: false, variant: 'h3' },
        { size: STAT_TILE_SIZE.lg, mono: false, variant: 'h2' },
      ] as const)(
        'THEN a $size value with mono=$mono has the $variant type style',
        ({ size, mono, variant }) => {
          const { typography } = captureTheme();

          expect(renderTile({ size, mono }).value).toHaveStyle(typeface(typography[variant]));
        },
      );
    });
  });

  describe('GIVEN a StatTile without a tone, a size and an alignment', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is neutral, medium and centered', () => {
        const { colors, typography } = captureTheme();

        const { tile, value } = renderTile();

        expect(tile).toHaveStyle({ alignItems: 'center' });
        expect(value).toHaveStyle({ ...typeface(typography.mono), color: colors.textPrimary });
      });
    });
  });

  describe('GIVEN a StatTile configured with align="left"', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN its texts start at the leading edge', () => {
        const { tile } = renderTile({ align: STAT_TILE_ALIGN.left });

        expect(tile).toHaveStyle({ alignItems: 'flex-start' });
      });
    });
  });
});
