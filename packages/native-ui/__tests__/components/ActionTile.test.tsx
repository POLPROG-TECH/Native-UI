import { screen, fireEvent } from '@testing-library/react';
import { ActionTile, type ActionTileProps } from '../../src/components/ActionTile';
import { ACTION_TILE_TONE, type ActionTileTone } from '../../src/components/actionTile/types';
import type { TextColorToken } from '../../src/tokens/textTokens';
import { captureTheme, clickTwice, renderWithTheme } from '../test-utils';

const TONE_COLORS: Record<ActionTileTone, { fill: TextColorToken; icon: TextColorToken }> = {
  primary: { fill: 'primaryLight', icon: 'primaryText' },
  success: { fill: 'successLight', icon: 'successText' },
  warning: { fill: 'warningLight', icon: 'warningText' },
  error: { fill: 'errorLight', icon: 'errorText' },
  neutral: { fill: 'surfaceSecondary', icon: 'textSecondary' },
};

function renderTile(props: Partial<ActionTileProps> = {}) {
  renderWithTheme(
    <ActionTile icon={<span>+</span>} label="Add entry" onPress={() => {}} {...props} />,
  );

  return screen.getByRole('button');
}

describe('ActionTile', () => {
  describe('GIVEN an ActionTile with an icon child and a label', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it shows the icon above the label, which is also its name', () => {
        const tile = renderTile();

        expect(tile).toHaveTextContent('+Add entry');
        expect(tile).toHaveAccessibleName('Add entry');
      });
    });
  });

  describe('GIVEN an ActionTile with a distinct accessibility label', () => {
    describe('WHEN it is rendered', () => {
      it('THEN screen readers get that name instead of the label', () => {
        const tile = renderTile({ label: 'Add', accessibilityLabel: 'Add a new entry' });

        expect(tile).toHaveAccessibleName('Add a new entry');
      });
    });
  });

  describe('GIVEN an ActionTile that is pressed twice', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    const countPresses = (pauseMs: number) => {
      const onPress = jest.fn();
      clickTwice(renderTile({ onPress }), pauseMs);

      return onPress.mock.calls.length;
    };

    describe('WHEN the second press comes within the time of the token', () => {
      it('THEN it is ignored as an accidental double tap', () => {
        const { debounceMs } = captureTheme().components.actionTile;

        expect(countPresses(debounceMs - 1)).toBe(1);
      });
    });

    describe('WHEN the second press comes later', () => {
      it('THEN both count', () => {
        const { debounceMs } = captureTheme().components.actionTile;

        expect(countPresses(debounceMs)).toBe(2);
      });
    });
  });

  describe('GIVEN a disabled ActionTile', () => {
    describe('WHEN it is clicked', () => {
      it('THEN it is announced as disabled, looks dimmed and onPress is never invoked', () => {
        const onPress = jest.fn();
        const tile = renderTile({ onPress, disabled: true });

        fireEvent.click(tile);

        expect(tile).toHaveAttribute('aria-disabled', 'true');
        expect(tile).toHaveStyle({ opacity: captureTheme().opacity.disabled });
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN each ActionTile tone', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(ACTION_TILE_TONE))(
        'THEN the icon and the chip behind it have the colors of that tone (%s)',
        (tone) => {
          const { colors } = captureTheme();
          const expected = TONE_COLORS[tone];

          renderTile({ tone, icon: ({ color }) => <span style={{ color }}>glyph</span> });

          const icon = screen.getByText('glyph');
          expect(icon).toHaveStyle({ color: colors[expected.icon] });
          expect(icon.parentElement).toHaveStyle({ backgroundColor: colors[expected.fill] });
        },
      );
    });

    describe('WHEN the tone is left out', () => {
      it('THEN it is the primary one', () => {
        const { primaryLight } = captureTheme().colors;

        renderTile();

        expect(screen.getByText('+').parentElement).toHaveStyle({ backgroundColor: primaryLight });
      });
    });
  });
});
