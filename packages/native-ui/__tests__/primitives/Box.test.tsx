import { screen } from '@testing-library/react';
import { Box, type BoxProps } from '../../src/primitives/Box';
import { borderRadius, spacing } from '../../src/tokens/spacing';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const TOKEN_PROPS: ReadonlyArray<{
  prop: string;
  props: BoxProps;
  expected: Record<string, string>;
}> = [
  { prop: 'p', props: { p: 'md' }, expected: { padding: px(spacing.md) } },
  { prop: 'padding', props: { padding: 'lg' }, expected: { padding: px(spacing.lg) } },
  {
    prop: 'px',
    props: { px: 'lg' },
    expected: { paddingLeft: px(spacing.lg), paddingRight: px(spacing.lg) },
  },
  {
    prop: 'py',
    props: { py: 'sm' },
    expected: { paddingTop: px(spacing.sm), paddingBottom: px(spacing.sm) },
  },
  { prop: 'm', props: { m: 'xl' }, expected: { margin: px(spacing.xl) } },
  {
    prop: 'mx',
    props: { mx: 'xs' },
    expected: { marginLeft: px(spacing.xs), marginRight: px(spacing.xs) },
  },
  {
    prop: 'my',
    props: { my: 'md' },
    expected: { marginTop: px(spacing.md), marginBottom: px(spacing.md) },
  },
  { prop: 'radius', props: { radius: 'md' }, expected: { borderRadius: px(borderRadius.md) } },
  {
    prop: 'borderRadius',
    props: { borderRadius: 'xl' },
    expected: { borderRadius: px(borderRadius.xl) },
  },
  { prop: 'flex', props: { flex: 1 }, expected: { flex: '1' } },
];

describe('Box', () => {
  describe('GIVEN a Box with one token prop', () => {
    describe('WHEN it is rendered', () => {
      it.each(TOKEN_PROPS)('THEN $prop sets the matching style', ({ props, expected }) => {
        renderWithTheme(<Box testID="box" {...props} />);

        expect(screen.getByTestId('box')).toHaveStyle(expected);
      });
    });
  });

  describe('GIVEN a Box with a background token', () => {
    describe('WHEN it is rendered in the light and in the dark theme', () => {
      it.each(['light', 'dark'] as const)(
        'THEN it takes that color from the active theme (%s)',
        (colorMode) => {
          const { surfaceSecondary } = captureTheme({ colorMode }).colors;

          renderWithTheme(<Box testID="box" bg="surfaceSecondary" />, { config: { colorMode } });

          expect(screen.getByTestId('box')).toHaveStyle({ backgroundColor: surfaceSecondary });
        },
      );
    });
  });

  describe('GIVEN a Box with both a short prop and its alias', () => {
    describe('WHEN they disagree', () => {
      it('THEN the short prop wins', () => {
        renderWithTheme(<Box testID="box" p="sm" padding="xl" radius="sm" borderRadius="xl" />);

        expect(screen.getByTestId('box')).toHaveStyle({
          padding: px(spacing.sm),
          borderRadius: px(borderRadius.sm),
        });
      });
    });
  });

  describe('GIVEN a Box with token props and its own style', () => {
    describe('WHEN both set the same property', () => {
      it('THEN the own style wins and the other tokens stay', () => {
        renderWithTheme(
          <Box testID="box" p="md" radius="md" style={{ padding: 3, width: 100 }}>
            <span>child</span>
          </Box>,
        );

        const box = screen.getByTestId('box');
        expect(box).toHaveStyle({
          padding: '3px',
          width: '100px',
          borderRadius: px(borderRadius.md),
        });
        expect(box).toHaveTextContent('child');
      });
    });
  });
});
