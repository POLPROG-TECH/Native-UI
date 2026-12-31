import { Platform } from 'react-native';
import { switchControlSemantics } from '../../src/components/switch/switchSemantics';

const ON = { name: 'Wi-Fi', value: true, disabled: false };

describe('switchControlSemantics', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a switch without a visible label', () => {
    describe('WHEN it is described on a phone', () => {
      it('THEN it has the role and the state of a switch', () => {
        expect(switchControlSemantics(ON)).toMatchObject({
          accessibilityLabel: 'Wi-Fi',
          accessibilityRole: 'switch',
          accessibilityState: { checked: true, disabled: false },
        });
      });
    });

    describe('WHEN it is described in a browser', () => {
      it('THEN it only has a name, because the checkbox inside is the switch', () => {
        jest.replaceProperty(Platform, 'OS', 'web');

        expect(switchControlSemantics(ON)).toEqual({ accessibilityLabel: 'Wi-Fi' });
      });
    });
  });
});
