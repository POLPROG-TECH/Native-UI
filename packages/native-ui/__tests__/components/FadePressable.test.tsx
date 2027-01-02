import { Text } from 'react-native';
import { FadePressable } from '../../src/components/press/FadePressable';
import {
  animatedStyleMock,
  captureTheme,
  fireEvent,
  renderWithTheme,
  screen,
  settledStyles,
} from '../test-utils';

const DISABLED_OPACITY = 0.5;

function renderRow(style?: { opacity: number }) {
  const handlers = { onPressIn: jest.fn(), onPressOut: jest.fn(), onPress: jest.fn() };
  animatedStyleMock().mockClear();
  renderWithTheme(
    <FadePressable accessibilityRole="button" style={style} {...handlers}>
      <Text>Open</Text>
    </FadePressable>,
  );

  return { row: screen.getByRole('button'), ...handlers };
}

describe('FadePressable', () => {
  describe('GIVEN a row at rest', () => {
    describe('WHEN a finger touches it and lifts', () => {
      it('THEN it dims under the finger and comes back', () => {
        const { opacity } = captureTheme();
        const { row, onPressIn, onPressOut } = renderRow();

        fireEvent.mouseDown(row);

        expect(settledStyles()).toContainEqual({ opacity: opacity.pressed });
        expect(onPressIn).toHaveBeenCalledTimes(1);

        fireEvent.mouseUp(row);

        expect(settledStyles()).toEqual([{ opacity: 1 }]);
        expect(onPressOut).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a row that is dimmed already', () => {
    describe('WHEN a finger touches it', () => {
      it('THEN it dims from there', () => {
        const { opacity } = captureTheme();
        const { row } = renderRow({ opacity: DISABLED_OPACITY });

        fireEvent.mouseDown(row);

        expect(settledStyles()).toContainEqual({ opacity: DISABLED_OPACITY * opacity.pressed });
      });
    });
  });
});
