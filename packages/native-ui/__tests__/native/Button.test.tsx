import { Button } from '../../src/components/Button';
import { configureHaptics } from '../../src/utils/haptics';
import { captureTheme, createHapticsMock, renderWithTheme, screen, userEvent } from './test-utils';

async function setUpPresses() {
  const onPress = jest.fn();
  const haptics = createHapticsMock();
  configureHaptics(haptics);
  await renderWithTheme(<Button title="Save" onPress={onPress} />);
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  return {
    press: () => user.press(screen.getByRole('button', { name: 'Save' })),
    onPress,
    haptics,
  };
}

describe('Button (real React Native renderer)', () => {
  beforeEach(() => {
    /* `userEvent` has to advance the fake timers itself, or its press delays never end. */
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN an enabled Button titled "Save"', () => {
    describe('WHEN it is rendered by the real React Native renderer', () => {
      it('THEN assistive technology sees an enabled button named "Save"', async () => {
        await renderWithTheme(<Button title="Save" onPress={jest.fn()} />);

        const button = screen.getByRole('button', { name: 'Save' });
        expect(button).toBeEnabled();
        expect(button).toHaveProp('accessibilityState', { disabled: false, busy: false });
      });
    });
  });

  describe('GIVEN a disabled Button with an onPress spy', () => {
    describe('WHEN the user presses it through the real Pressable responder', () => {
      it('THEN it is announced as disabled and the handler never runs', async () => {
        const onPress = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
        await renderWithTheme(<Button title="Save" onPress={onPress} disabled />);
        const button = screen.getByRole('button', { name: 'Save' });

        await user.press(button);

        expect(button).toBeDisabled();
        expect(button).toHaveProp('accessibilityState', { disabled: true, busy: false });
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a Button in its loading state', () => {
    describe('WHEN it is rendered', () => {
      it('THEN the button stays reachable by name, is announced as busy and disabled, and the label stays mounted (invisible) so the width is stable', async () => {
        await renderWithTheme(<Button title="Save" onPress={jest.fn()} loading />);

        const button = screen.getByRole('button', { name: 'Save' });
        expect(button).toBeDisabled();
        expect(button).toHaveProp('accessibilityState', { disabled: true, busy: true });
        expect(screen.getByText('Save', { includeHiddenElements: true })).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a Button with a glow', () => {
    describe('WHEN it is rendered', () => {
      it.each([
        { variant: 'primary', accent: 'primary' },
        { variant: 'danger', accent: 'error' },
      ] as const)(
        'THEN a $variant button glows in its own accent color',
        async ({ variant, accent }) => {
          const { colors, glowShadow } = await captureTheme();

          await renderWithTheme(<Button title="Pay" onPress={jest.fn()} variant={variant} glow />);

          expect(screen.getByRole('button')).toHaveStyle(glowShadow(colors[accent]));
        },
      );

      it('THEN its own color replaces the accent', async () => {
        const { glowShadow } = await captureTheme();

        await renderWithTheme(<Button title="Pay" onPress={jest.fn()} glow="#ff00ff" />);

        expect(screen.getByRole('button')).toHaveStyle(glowShadow('#ff00ff'));
      });
    });
  });

  describe('GIVEN an enabled Button with onPress and haptics spies', () => {
    describe('WHEN the user double taps it', () => {
      it('THEN that is one press with one haptic tick', async () => {
        const { press, onPress, haptics } = await setUpPresses();

        await press();
        await press();

        expect(onPress).toHaveBeenCalledTimes(1);
        expect(haptics.medium).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the user taps it again after the time of the token', () => {
      it('THEN both taps count', async () => {
        const { debounceMs } = (await captureTheme()).components.button;
        const { press, onPress } = await setUpPresses();

        await press();
        jest.advanceTimersByTime(debounceMs);
        await press();

        expect(onPress).toHaveBeenCalledTimes(2);
      });
    });
  });
});
