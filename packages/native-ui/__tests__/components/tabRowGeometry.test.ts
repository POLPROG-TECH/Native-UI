import { Platform } from 'react-native';
import { scrollTargetFor, type RowGeometry } from '../../src/components/tabs/rowGeometry';

const VALUES = ['first', 'middle', 'last'];
const TAB_WIDTH = 200;

function rightToLeftRow(reportedX: number | null): RowGeometry {
  const spans = VALUES.map(
    (value, index) =>
      [value, { x: (VALUES.length - 1 - index) * TAB_WIDTH, width: TAB_WIDTH }] as const,
  );

  return { spans: new Map(spans), viewportWidth: 300, contentWidth: 600, reportedX };
}

function revealing(selected: string) {
  return { values: VALUES, selected, inset: 16 };
}

describe('scrollTargetFor', () => {
  const initialPlatform = Platform.OS;

  afterEach(() => {
    Platform.OS = initialPlatform;
  });

  describe('GIVEN a right-to-left row that has not been scrolled', () => {
    describe('WHEN the first tab is selected', () => {
      it('THEN it is already visible at the right edge', () => {
        expect(scrollTargetFor(rightToLeftRow(null), revealing('first'))).toBeNull();
      });
    });

    describe('WHEN the last tab is selected on a phone', () => {
      it('THEN the target counts from the left edge', () => {
        expect(scrollTargetFor(rightToLeftRow(null), revealing('last'))).toBe(0);
      });
    });

    describe('WHEN the last tab is selected in a browser', () => {
      it('THEN the target counts from the right edge with a negative number', () => {
        Platform.OS = 'web';

        expect(scrollTargetFor(rightToLeftRow(0), revealing('last'))).toBe(-300);
      });
    });
  });

  describe('GIVEN a row that has not been measured', () => {
    describe('WHEN a tab is selected', () => {
      it('THEN there is nothing to scroll to yet', () => {
        const geometry = { ...rightToLeftRow(null), viewportWidth: 0 };

        expect(scrollTargetFor(geometry, revealing('last'))).toBeNull();
      });
    });
  });
});
