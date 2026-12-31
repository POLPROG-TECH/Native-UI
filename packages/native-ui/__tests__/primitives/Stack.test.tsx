import { screen } from '@testing-library/react';
import { HStack, VStack, type StackBaseProps } from '../../src/primitives/Stack';
import { borderRadius, spacing } from '../../src/tokens/spacing';
import { captureTheme, css, px, renderWithTheme } from '../test-utils';

const STACKS = [
  { name: 'VStack', Stack: VStack, direction: 'column', defaultAlign: '' },
  { name: 'HStack', Stack: HStack, direction: 'row', defaultAlign: 'center' },
];

const LAYOUT_PROPS: ReadonlyArray<{
  prop: string;
  props: StackBaseProps;
  expected: Record<string, string>;
}> = [
  { prop: 'gap', props: { gap: 'md' }, expected: { gap: px(spacing.md) } },
  { prop: 'spacing', props: { spacing: 'lg' }, expected: { gap: px(spacing.lg) } },
  { prop: 'align', props: { align: 'flex-end' }, expected: { alignItems: 'flex-end' } },
  {
    prop: 'justify',
    props: { justify: 'space-between' },
    expected: { justifyContent: 'space-between' },
  },
  { prop: 'wrap', props: { wrap: true }, expected: { flexWrap: 'wrap' } },
  { prop: 'flex', props: { flex: 1 }, expected: { flex: '1' } },
  { prop: 'p', props: { p: 'lg' }, expected: { padding: px(spacing.lg) } },
  {
    prop: 'mx',
    props: { mx: 'sm' },
    expected: { marginLeft: px(spacing.sm), marginRight: px(spacing.sm) },
  },
  { prop: 'radius', props: { radius: 'md' }, expected: { borderRadius: px(borderRadius.md) } },
];

describe.each(STACKS)('$name', ({ Stack, direction, defaultAlign }) => {
  describe('GIVEN a stack with two children and no props', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it lays them out in its direction, in reading order', () => {
        renderWithTheme(
          <Stack testID="stack">
            <span>one</span>
            <span>two</span>
          </Stack>,
        );

        const stack = screen.getByTestId('stack');
        expect(stack).toHaveStyle(css({ flexDirection: direction }));
        expect(stack.style.alignItems).toBe(defaultAlign);
        expect(Array.from(stack.children, (child) => child.textContent)).toEqual(['one', 'two']);
      });
    });
  });

  describe('GIVEN a stack with one layout prop', () => {
    describe('WHEN it is rendered', () => {
      it.each(LAYOUT_PROPS)('THEN $prop sets the matching style', ({ props, expected }) => {
        renderWithTheme(<Stack testID="stack" {...props} />);

        expect(screen.getByTestId('stack')).toHaveStyle(expected);
      });
    });
  });

  describe('GIVEN a stack with gap and its alias spacing', () => {
    describe('WHEN they disagree', () => {
      it('THEN gap wins', () => {
        renderWithTheme(<Stack testID="stack" gap="xs" spacing="xl" />);

        expect(screen.getByTestId('stack')).toHaveStyle({ gap: px(spacing.xs) });
      });
    });
  });

  describe('GIVEN a stack with a background token', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it takes that color from the theme', () => {
        const { surfaceSecondary } = captureTheme().colors;

        renderWithTheme(<Stack testID="stack" bg="surfaceSecondary" />);

        expect(screen.getByTestId('stack')).toHaveStyle({ backgroundColor: surfaceSecondary });
      });
    });
  });

  describe('GIVEN a stack with a token prop and its own style', () => {
    describe('WHEN both set the same property', () => {
      it('THEN the own style wins', () => {
        renderWithTheme(<Stack testID="stack" gap="md" style={{ gap: 3 }} />);

        expect(screen.getByTestId('stack')).toHaveStyle({ gap: '3px' });
      });
    });
  });
});
