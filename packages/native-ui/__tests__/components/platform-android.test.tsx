import { Platform } from 'react-native';
import { screen } from '@testing-library/react';
import { BottomTabBar } from '../../src/components/BottomTabBar';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const items = [
  { key: 'home', label: 'Home', icon: () => <></> },
  { key: 'settings', label: 'Settings', icon: () => <></> },
];

const HOME_INDICATOR = 34;

function renderBar(safeBottomInset?: number) {
  renderWithTheme(
    <BottomTabBar
      items={items}
      activeKey="home"
      onSelect={() => {}}
      safeBottomInset={safeBottomInset}
    />,
  );

  return screen.getByRole('tablist');
}

describe('BottomTabBar bottom padding per platform', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe.each([
    { os: 'ios', token: 'paddingBottomIos' },
    { os: 'android', token: 'paddingBottomAndroid' },
    { os: 'web', token: 'paddingBottomAndroid' },
  ] as const)('GIVEN a BottomTabBar on $os', ({ os, token }) => {
    describe('WHEN nothing covers the bottom of the screen', () => {
      it(`THEN the tabs keep the distance of ${token}`, () => {
        jest.replaceProperty(Platform, 'OS', os);
        const padding = captureTheme().components.bottomTabBar[token];

        expect(renderBar()).toHaveStyle({ paddingBottom: px(padding) });
      });
    });

    describe('WHEN the home indicator lies over the bottom of the screen', () => {
      it('THEN the tabs keep that distance from the indicator', () => {
        jest.replaceProperty(Platform, 'OS', os);
        const padding = captureTheme().components.bottomTabBar[token];

        expect(renderBar(HOME_INDICATOR)).toHaveStyle({
          paddingBottom: px(padding + HOME_INDICATOR),
        });
      });
    });
  });
});
