import React from 'react';
import { Platform } from 'react-native';
import { BottomTabBar } from '../../src/components/BottomTabBar';
import { Checkbox } from '../../src/components/Checkbox';
import { Radio } from '../../src/components/Radio';
import { act, captureTheme, fireEvent, renderWithTheme, screen } from './test-utils';

async function readThemeOutlineColor(): Promise<string> {
  const theme = await captureTheme();

  return theme.components.focusRing.color ?? theme.colors.primaryText;
}

const fakeDocument = new EventTarget();

function emulateWeb(): void {
  jest.replaceProperty(Platform, 'OS', 'web');
  Reflect.set(globalThis, 'document', fakeDocument);
}

async function focusAfter(
  inputEvent: 'keydown' | 'pointerdown',
  target: ReturnType<typeof screen.getByLabelText>,
) {
  await act(async () => {
    fakeDocument.dispatchEvent(new Event(inputEvent));
  });
  await fireEvent(target, 'focus');
}

const controls: ReadonlyArray<[string, React.ReactElement, string]> = [
  ['a Checkbox', <Checkbox checked={false} onChange={() => {}} label="Accept" />, 'Accept'],
  ['a Radio', <Radio selected={false} onPress={() => {}} label="Weekly" />, 'Weekly'],
  [
    'a BottomTabBar tab',
    <BottomTabBar
      items={[
        { key: 'home', label: 'Home', icon: () => null },
        { key: 'inbox', label: 'Inbox', icon: () => null },
      ]}
      activeKey="home"
      onSelect={() => {}}
    />,
    'Inbox',
  ],
];

describe('focus ring (real React Native renderer)', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    Reflect.deleteProperty(globalThis, 'document');
  });

  describe.each(controls)('GIVEN %s', (_name, ui, accessibleName) => {
    describe('WHEN it receives focus', () => {
      it('THEN it draws the themed outline', async () => {
        const outlineColor = await readThemeOutlineColor();
        await renderWithTheme(ui);
        const target = screen.getByLabelText(accessibleName);

        await fireEvent(target, 'focus');

        expect(target).toHaveStyle({ outlineStyle: 'solid', outlineWidth: 2, outlineColor });
      });
    });

    describe('WHEN it receives focus and then loses it', () => {
      it('THEN the outline is gone', async () => {
        await renderWithTheme(ui);
        const target = screen.getByLabelText(accessibleName);

        await fireEvent(target, 'focus');
        await fireEvent(target, 'blur');

        expect(target).not.toHaveStyle({ outlineStyle: 'solid' });
      });
    });

    describe('WHEN it is rendered without focus', () => {
      it('THEN no outline is drawn', async () => {
        await renderWithTheme(ui);

        const target = screen.getByLabelText(accessibleName);

        expect(target).not.toHaveStyle({ outlineStyle: 'solid' });
      });
    });

    describe('WHEN it receives focus on web right after a key press', () => {
      it('THEN it draws the themed outline', async () => {
        const outlineColor = await readThemeOutlineColor();
        emulateWeb();
        await renderWithTheme(ui);
        const target = screen.getByLabelText(accessibleName);

        await focusAfter('keydown', target);

        expect(target).toHaveStyle({ outlineStyle: 'solid', outlineWidth: 2, outlineColor });
      });
    });

    describe('WHEN it receives focus on web right after a pointer press', () => {
      it('THEN only the browser outline is suppressed and no ring is drawn', async () => {
        emulateWeb();
        await renderWithTheme(ui);
        const target = screen.getByLabelText(accessibleName);

        await focusAfter('pointerdown', target);

        expect(target).toHaveStyle({ outlineWidth: 0 });
        expect(target).not.toHaveStyle({ outlineStyle: 'solid' });
      });
    });
  });
});
