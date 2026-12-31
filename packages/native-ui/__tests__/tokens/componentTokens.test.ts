import {
  borderRadius,
  buildComponentTokens,
  duration,
  resolveComponentTokens,
  spacing,
  type ComponentTokenContext,
} from '../../src';

const context: ComponentTokenContext = { spacing, borderRadius, duration };

const { avatar, button, card, checkbox, chip, emptyState, iconButton, listHeader } =
  buildComponentTokens(context);

const SIZE_STEPS = [
  {
    component: 'Avatar',
    steps: [avatar.sm, avatar.md, avatar.lg, avatar.xl].map(({ size }) => size),
  },
  {
    component: 'Button',
    steps: [button.sm, button.md, button.lg].map(({ minHeight }) => minHeight),
  },
  {
    component: 'Card',
    steps: [card.compact, card.regular, card.spacious].map(({ padding }) => padding),
  },
  { component: 'Checkbox', steps: [checkbox.sm, checkbox.md].map(({ size }) => size) },
  { component: 'Chip', steps: [chip.sm, chip.md].map(({ minHeight }) => minHeight) },
  {
    component: 'EmptyState',
    steps: [emptyState.sm, emptyState.md, emptyState.lg].map(({ iconSize }) => iconSize),
  },
  { component: 'IconButton', steps: [iconButton.sm, iconButton.md, iconButton.lg] },
  {
    component: 'ListHeader',
    steps: [listHeader.xs, listHeader.sm, listHeader.md, listHeader.lg].map(
      ({ marginBottom }) => marginBottom,
    ),
  },
];

describe('component tokens', () => {
  describe('GIVEN a component that comes in several sizes', () => {
    describe('WHEN its sizes are compared', () => {
      it.each(SIZE_STEPS)('THEN each is larger than the one before ($component)', ({ steps }) => {
        const ascending = [...new Set(steps)].sort((a, b) => a - b);

        expect(steps).toEqual(ascending);
      });
    });
  });

  describe('GIVEN the scales of a theme', () => {
    describe('WHEN one token of one component is overridden', () => {
      it('THEN every other token of every component keeps its default', () => {
        const defaults = buildComponentTokens(context);
        const width = defaults.focusRing.width + 1;

        const resolved = resolveComponentTokens(context, { focusRing: { width } });

        expect(resolved).toEqual({ ...defaults, focusRing: { ...defaults.focusRing, width } });
      });
    });

    describe('WHEN nothing is overridden', () => {
      it('THEN the defaults come back', () => {
        expect(resolveComponentTokens(context)).toEqual(buildComponentTokens(context));
      });
    });
  });
});
