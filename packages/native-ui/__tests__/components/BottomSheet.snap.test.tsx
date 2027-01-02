import { Text } from 'react-native';
import { BottomSheet, type BottomSheetProps } from '../../src/components/BottomSheet';
import { layOut } from '../shared/layOut';
import { captureResponder } from '../shared/panResponder';
import {
  act,
  captureTheme,
  createHapticsMock,
  fireEvent,
  px,
  renderWithTheme,
  screen,
  settledStyles,
} from '../test-utils';
import { configureHaptics } from '../../src/utils/haptics';

const SNAP_POINTS = [200, 500];

function renderSheet(props: Partial<BottomSheetProps> = {}) {
  const onClose = jest.fn();
  const onSnapChange = jest.fn();
  const { fire } = captureResponder();
  renderWithTheme(
    <BottomSheet
      visible
      onClose={onClose}
      onSnapChange={onSnapChange}
      snapPoints={SNAP_POINTS}
      testID="sheet"
      {...props}
    >
      <BottomSheet.ScrollView testID="list">
        <Text>Order 1</Text>
      </BottomSheet.ScrollView>
      <BottomSheet.Footer testID="footer">
        <Text>Pay</Text>
      </BottomSheet.Footer>
    </BottomSheet>,
  );

  return { onClose, onSnapChange, fire };
}

describe('BottomSheet with snap points', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a sheet that opens at the lower one', () => {
    describe('WHEN it is measured', () => {
      it('THEN it is as high as the highest one and stands low enough to show the lower', () => {
        renderSheet();
        layOut(screen.getByTestId('sheet'), { height: 500 });

        expect(screen.getByTestId('sheet')).toHaveStyle({ height: px(500) });
        expect(settledStyles()).toContainEqual(
          expect.objectContaining({ transform: [{ translateY: 300 }, { translateY: '0%' }] }),
        );
      });

      it('THEN the end of the list and the footer stay on the screen', () => {
        renderSheet();
        layOut(screen.getByTestId('sheet'), { height: 500 });

        expect(screen.getByText('Order 1').nextElementSibling).toHaveStyle({ height: px(300) });
        expect(settledStyles()).toContainEqual({ transform: [{ translateY: -300 }] });
        expect(screen.getByTestId('footer')).toHaveStyle({
          backgroundColor: captureTheme().colors.surface,
        });
      });
    });

    describe('WHEN someone who cannot drag presses the handle', () => {
      it('THEN it goes through the snap points in turn', () => {
        const { onSnapChange } = renderSheet();
        const handle = screen.getByRole('button', { name: 'Resize' });

        fireEvent.click(handle);
        fireEvent.click(handle);

        expect(onSnapChange.mock.calls).toEqual([[1], [0]]);
      });
    });
  });

  describe('GIVEN a sheet with one snap point', () => {
    describe('WHEN it is drawn', () => {
      it('THEN its handle does not promise another size', () => {
        renderSheet({ snapPoints: ['50%'] });

        expect(screen.queryByRole('button', { name: 'Resize' })).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a sheet without snap points', () => {
    describe('WHEN it is drawn', () => {
      it('THEN it is as high as its content and the handle is only a sign', () => {
        renderSheet({ snapPoints: undefined });

        expect(screen.getByTestId('sheet').style.height).toBe('');
        expect(screen.queryByRole('button', { name: 'Resize' })).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a finger that pulls the sheet past the point where it closes', () => {
    const pullDown = (haptic?: BottomSheetProps['haptic']) => {
      const haptics = createHapticsMock();
      configureHaptics(haptics);
      const { fire } = renderSheet({ snapPoints: undefined, haptic });

      act(() => {
        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 300 });
      });

      return haptics;
    };

    describe('WHEN it gets there', () => {
      it('THEN the hand feels it, unless the app wants silence', () => {
        expect(pullDown().selection).toHaveBeenCalledTimes(1);
        expect(pullDown(false).selection).not.toHaveBeenCalled();
      });
    });
  });
});
