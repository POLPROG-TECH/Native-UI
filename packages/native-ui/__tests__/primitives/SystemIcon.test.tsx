import { I18nManager, Platform } from 'react-native';
import { screen } from '@testing-library/react';
import { SystemIcon, type SystemIconName } from '../../src/primitives/SystemIcon';
import { GLYPH_RENDERERS } from '../../src/primitives/systemIcon/glyphs';
import { typedKeys } from '../../src/utils/typedKeys';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const NAMES = typedKeys(GLYPH_RENDERERS);

function drawingOf(name: SystemIconName): string {
  renderWithTheme(<SystemIcon name={name} testID={name} />);

  return screen.getByTestId(name).innerHTML;
}

function chevronRotation(testID: string): string {
  const box = screen.getByTestId(testID);
  const stroke = box.firstElementChild;

  if (!(stroke instanceof HTMLElement)) {
    throw new Error('chevron stroke not rendered');
  }

  return stroke.style.transform;
}

describe('SystemIcon', () => {
  afterEach(() => {
    I18nManager.isRTL = false;
  });

  describe('GIVEN an icon of 24 points', () => {
    describe('WHEN it renders', () => {
      it.each(NAMES)('THEN the box has the requested size (%s)', (name) => {
        renderWithTheme(<SystemIcon name={name} size={24} testID="icon" />);

        expect(screen.getByTestId('icon')).toHaveStyle({ width: '24px', height: '24px' });
      });
    });
  });

  describe('GIVEN every icon of the set', () => {
    describe('WHEN they are drawn', () => {
      it('THEN none is empty and no two look the same', () => {
        const drawings = NAMES.map(drawingOf);

        expect(drawings).not.toContain('');
        expect(new Set(drawings).size).toBe(NAMES.length);
      });
    });
  });

  describe('GIVEN the plus and minus glyphs', () => {
    describe('WHEN both render', () => {
      it('THEN plus draws one more stroke than minus', () => {
        renderWithTheme(<SystemIcon name="plus" testID="plus" />);
        renderWithTheme(<SystemIcon name="minus" testID="minus" />);

        expect(screen.getByTestId('plus').childElementCount).toBe(2);
        expect(screen.getByTestId('minus').childElementCount).toBe(1);
      });
    });
  });

  describe('GIVEN the more glyph', () => {
    describe('WHEN it renders', () => {
      it('THEN three dots are drawn in the requested color', () => {
        renderWithTheme(<SystemIcon name="more" color="#ff0000" testID="more" />);

        const row = screen.getByTestId('more').firstElementChild;
        expect(row?.childElementCount).toBe(3);
        expect(row?.firstElementChild).toHaveStyle({ backgroundColor: '#ff0000' });
      });
    });
  });

  describe('GIVEN the search glyph', () => {
    describe('WHEN it renders', () => {
      it('THEN a ring lens in the requested color and a handle are drawn', () => {
        renderWithTheme(<SystemIcon name="search" color="#00ff00" testID="search" />);

        const box = screen.getByTestId('search');
        expect(box.childElementCount).toBe(2);
        expect(box.firstElementChild).toHaveStyle({ borderColor: '#00ff00' });
      });
    });
  });

  describe('GIVEN an icon without a size', () => {
    describe('WHEN it renders', () => {
      it('THEN the medium icon token is used', () => {
        const { md } = captureTheme().iconSize;

        renderWithTheme(<SystemIcon name="close" testID="icon" />);

        expect(screen.getByTestId('icon')).toHaveStyle({ width: px(md) });
      });
    });
  });

  describe('GIVEN the left-to-right rotation of a left chevron', () => {
    describe('WHEN the layout is right-to-left', () => {
      it('THEN the left chevron is drawn like a right one and vice versa', () => {
        renderWithTheme(<SystemIcon name="chevronLeft" testID="ltr" />);
        const ltr = chevronRotation('ltr');

        I18nManager.isRTL = true;
        renderWithTheme(<SystemIcon name="chevronLeft" testID="rtl" />);
        renderWithTheme(<SystemIcon name="chevronRight" testID="rtl-right" />);

        expect(chevronRotation('rtl')).not.toBe(ltr);
        expect(chevronRotation('rtl-right')).toBe(ltr);
      });
    });
  });

  describe('GIVEN glyphs drawn from the borders of a view', () => {
    describe('WHEN the app reads from right to left and swaps left and right', () => {
      it.each(['check', 'chevronDown', 'chevronUp', 'chevronLeft', 'chevronRight'] as const)(
        'THEN the borders keep their sides (%s)',
        (name) => {
          I18nManager.isRTL = true;
          renderWithTheme(<SystemIcon name={name} testID="icon" />);

          expect(screen.getByTestId('icon').firstElementChild).toHaveStyle({ direction: 'ltr' });
        },
      );
    });

    describe('WHEN the app runs in a browser', () => {
      it('THEN the glyph has no direction style, which React Native Web rejects', () => {
        jest.replaceProperty(Platform, 'OS', 'web');
        renderWithTheme(<SystemIcon name="check" testID="icon" />);

        const glyph = screen.getByTestId('icon').firstElementChild;
        jest.restoreAllMocks();

        expect(glyph).toHaveAttribute('dir', 'ltr');
        expect(glyph).not.toHaveStyle({ direction: 'ltr' });
      });
    });
  });
});
