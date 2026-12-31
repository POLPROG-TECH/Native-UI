import { StyleSheet } from 'react-native';
import {
  buildCompactRowStyle,
  buildTriggerFrameStyle,
  buildTriggerPressStyle,
} from '../../src/components/datePicker/datePickerStyles';
import {
  buildSearchInputStyle,
  buildSearchSlotStyles,
} from '../../src/components/searchBar/searchBarStyles';
import { buildToastSurfaceStyle } from '../../src/components/toast/toastAppearance';
import { captureTheme } from '../test-utils';

const PHYSICAL_SIDE = /left|right/i;

const SYMMETRIC_EDGES = ['left', 'right'];

function physicalSides(style: object): string[] {
  return Object.keys(style).filter((key) => PHYSICAL_SIDE.test(key));
}

/*
 * Browsers do not swap left and right in right-to-left layouts, so a physical
 * side ends up on the wrong edge.
 */
describe('one-sided styles', () => {
  describe('GIVEN components with a leading or a trailing part', () => {
    describe('WHEN their styles are built', () => {
      it('THEN sides are named by reading direction', () => {
        const theme = captureTheme();
        const { colors } = theme;
        const slots = buildSearchSlotStyles(theme, true);
        const styles = [
          buildSearchInputStyle(theme, true, true),
          slots.start,
          slots.end,
          slots.clear,
          buildCompactRowStyle(theme, colors.controlBorder),
          buildTriggerFrameStyle(theme, colors.controlBorder, true),
          buildTriggerPressStyle(theme, true),
        ];

        const sides = styles.flatMap((style) => physicalSides(StyleSheet.flatten(style) ?? {}));

        expect(sides).toEqual([]);
      });
    });
  });

  describe('GIVEN the surface toast with an accent on one edge', () => {
    describe('WHEN its style is built', () => {
      it('THEN only the edges it is pinned to are physical', () => {
        const theme = captureTheme({ components: { toast: { appearance: 'surface' } } });

        const sides = physicalSides(buildToastSurfaceStyle(theme, theme.colors.success));

        expect(sides.filter((side) => !SYMMETRIC_EDGES.includes(side))).toEqual([]);
      });
    });
  });
});
