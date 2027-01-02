import { useEffect } from 'react';
import { Text } from 'react-native';
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheet } from '../../../src/components/BottomSheet';
import { Slider } from '../../../src/components/Slider';
import { configureGestures } from '../../../src/gestures';
import { responderEngine } from '../../../src/gestures/responderEngine';
import { gestureHandler } from '../../../src/modules/gestureHandler';
import { NativeUIProvider } from '../../../src/theme';
import { createGestureEvent } from '../../shared/gestures';
import { fireEvent, render, renderWithTheme, screen } from '../test-utils';

jest.mock('react-native-gesture-handler', () => {
  const actual: typeof import('react-native-gesture-handler') = jest.requireActual(
    'react-native-gesture-handler',
  );
  const watched = {
    GestureDetector: jest.fn(actual.GestureDetector),
    GestureHandlerRootView: jest.fn(actual.GestureHandlerRootView),
  };

  /* A copy would read every export, also those that warn when somebody reads them. */
  return new Proxy(actual, {
    get: (target, name) => Reflect.get(name in watched ? watched : target, name),
  });
});

describe('The gesture-handler engine', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    configureGestures(gestureHandler);
  });

  afterEach(() => configureGestures(responderEngine));

  describe('GIVEN a sheet with a list', () => {
    const renderSheet = (swipeToDismiss: boolean) =>
      renderWithTheme(
        <BottomSheet visible onClose={jest.fn()} swipeToDismiss={swipeToDismiss}>
          <BottomSheet.Header>
            <Text>Orders</Text>
          </BottomSheet.Header>
          <BottomSheet.ScrollView testID="list">
            <Text>Order 1</Text>
          </BottomSheet.ScrollView>
        </BottomSheet>,
      );

    describe('WHEN it opens', () => {
      it('THEN its dialog has a gesture root of its own and every part follows a finger', async () => {
        await renderSheet(true);

        expect(GestureHandlerRootView).toHaveBeenCalled();
        expect(GestureDetector).toHaveBeenCalledTimes(3);
        expect(screen.getByTestId('list')).toHaveProp('bounces', false);
        expect(screen.getByText('Order 1')).toBeOnTheScreen();
      });
    });

    describe('WHEN a swipe must not move it', () => {
      it('THEN its list bounces like any other', async () => {
        await renderSheet(false);

        expect(screen.getByTestId('list')).not.toHaveProp('bounces', false);
      });
    });

    describe('WHEN the swipe is turned off while it is open', () => {
      it('THEN its parts keep what they know', async () => {
        const onMount = jest.fn();

        function Draft() {
          useEffect(onMount, []);

          return <Text>Draft</Text>;
        }

        const sheet = (dismissable: boolean) => (
          <BottomSheet visible onClose={jest.fn()} dismissable={dismissable}>
            <BottomSheet.Header>
              <Draft />
            </BottomSheet.Header>
            <BottomSheet.ScrollView>
              <Draft />
            </BottomSheet.ScrollView>
          </BottomSheet>
        );
        const { rerender } = await render(sheet(true), { wrapper: NativeUIProvider });

        await rerender(sheet(false));

        expect(screen.getAllByText('Draft')).toHaveLength(2);
        expect(onMount).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('GIVEN a slider', () => {
    const renderSlider = async (onValueChange = jest.fn()) => {
      await renderWithTheme(
        <GestureHandlerRootView>
          <Slider value={1} onValueChange={onValueChange} accessibilityLabel="Volume" testID="v" />
        </GestureHandlerRootView>,
      );

      return screen.getByTestId('v');
    };

    describe('WHEN it is tapped', () => {
      it('THEN the tap still sets the value', async () => {
        const onValueChange = jest.fn();
        const slider = await renderSlider(onValueChange);

        expect(slider.props.onStartShouldSetResponder(createGestureEvent())).toBe(true);

        await fireEvent(slider, 'responderGrant', createGestureEvent());
        await fireEvent(slider, 'responderRelease', createGestureEvent());

        expect(onValueChange).toHaveBeenCalledWith(0);
      });
    });

    describe('WHEN React Native gives it the touch', () => {
      it('THEN it does not lock the touch, which would cancel the drag on Android', async () => {
        const slider = await renderSlider();

        expect(slider.props.onResponderGrant(createGestureEvent())).toBe(false);
      });
    });
  });
});
