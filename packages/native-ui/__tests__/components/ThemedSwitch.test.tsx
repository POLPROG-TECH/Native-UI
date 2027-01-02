import { I18nManager, Platform } from 'react-native';
import { Switch } from '../../src/components/Switch';
import { ThemedSwitch } from '../../src/components/switch/ThemedSwitch';
import { SWITCH_APPEARANCE } from '../../src/tokens/components/controls';
import type { NativeUIConfig } from '../../src/theme/types';
import {
  animatedStyleMock,
  captureTheme,
  fireEvent,
  renderWithTheme,
  screen,
  settledStyles,
  settledTransforms,
} from '../test-utils';

const THEMED = { components: { switch: { appearance: SWITCH_APPEARANCE.themed } } } as const;

function thumbPlace(value: boolean, isHeld = false) {
  animatedStyleMock().mockClear();
  const { unmount } = renderWithTheme(<ThemedSwitch value={value} isHeld={isHeld} />);
  const [place] = settledTransforms();
  unmount();

  return place;
}

describe('ThemedSwitch', () => {
  afterEach(() => {
    I18nManager.isRTL = false;
  });

  describe('GIVEN a switch that is on and one that is off', () => {
    describe('WHEN they are drawn', () => {
      it('THEN their thumbs lie at opposite ends, and the other way round in Arabic', () => {
        const { trackWidth, trackHeight } = captureTheme().components.switch;
        const atStart = [{ translateX: 0 }];
        const atEnd = [{ translateX: trackWidth - trackHeight }];

        expect([thumbPlace(false), thumbPlace(true)]).toEqual([atStart, atEnd]);

        I18nManager.isRTL = true;

        expect([thumbPlace(false), thumbPlace(true)]).toEqual([atEnd, atStart]);
      });

      it('THEN the track shows the state with its color', () => {
        const { colors } = captureTheme();
        animatedStyleMock().mockClear();

        renderWithTheme(<ThemedSwitch value isHeld={false} />);

        expect(settledStyles()).toContainEqual({ backgroundColor: colors.primary });
      });
    });
  });

  describe('GIVEN a finger on the row', () => {
    describe('WHEN the thumb is held', () => {
      it('THEN it grows towards the middle and stays inside the track', () => {
        const { trackWidth, trackHeight, heldThumbStretch } = captureTheme().components.switch;

        expect(thumbPlace(true, true)).toEqual([
          { translateX: trackWidth - trackHeight - heldThumbStretch },
        ]);
      });
    });
  });
});

describe('The appearance of a Switch', () => {
  const originalOs = Platform.OS;
  const appearanceOn = (os: typeof Platform.OS) => {
    Platform.OS = os;

    return captureTheme().components.switch.appearance;
  };

  afterEach(() => {
    Platform.OS = originalOs;
  });

  describe('GIVEN no setting of the app', () => {
    describe('WHEN the switch is drawn', () => {
      it('THEN iOS keeps its own control and the others get the one of the theme', () => {
        expect(appearanceOn('ios')).toBe(SWITCH_APPEARANCE.platform);
        expect(appearanceOn('android')).toBe(SWITCH_APPEARANCE.themed);
        expect(appearanceOn('web')).toBe(SWITCH_APPEARANCE.themed);
      });
    });
  });

  describe('GIVEN a themed switch without a label', () => {
    describe('WHEN it is pressed', () => {
      it('THEN it is one named switch that reports the change once', () => {
        const config: NativeUIConfig = { colorMode: 'light', ...THEMED };
        const onValueChange = jest.fn();
        renderWithTheme(
          <Switch value={false} onValueChange={onValueChange} accessibilityLabel="Wi-Fi" />,
          { config },
        );

        fireEvent.click(screen.getByRole('switch', { name: 'Wi-Fi' }));

        expect(onValueChange.mock.calls).toEqual([[true]]);
      });
    });
  });
});
