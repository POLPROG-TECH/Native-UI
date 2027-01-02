import type { ReactElement } from 'react';
import { DeviceEventEmitter, Platform, StyleSheet, Text } from 'react-native';
import { BottomSheet } from '../../src/components/BottomSheet';
import { InputPrompt } from '../../src/components/InputPrompt';
import { Modal } from '../../src/components/Modal';
import { act, fireEvent, renderWithTheme, screen } from './test-utils';

const WINDOW_HEIGHT = 800;
const KEYBOARD_TOP = 500;

type HostElement = ReturnType<typeof screen.getByText>;

/* The outermost one inside the window of the dialog: a sheet in it measures itself as well. */
function keyboardArea(content: string): HostElement {
  const measured: HostElement[] = [];
  let element: HostElement | null = screen.getByText(content);

  while (element) {
    if (element.props.onLayout) {
      measured.push(element);
    }

    element = element.parent;
  }

  const area = measured[measured.length - 2];

  if (!area) {
    throw new Error('No element inside the window reacts to layout');
  }

  return area;
}

const bottomPadding = (content: string) =>
  StyleSheet.flatten(keyboardArea(content).props.style).paddingBottom ?? 0;

async function openKeyboard(content: string, windowHeight: number) {
  await fireEvent(keyboardArea(content), 'layout', {
    persist: () => {},
    nativeEvent: { layout: { x: 0, y: 0, width: 400, height: windowHeight } },
  });
  await act(async () => {
    DeviceEventEmitter.emit('keyboardDidShow', {
      endCoordinates: { screenX: 0, screenY: KEYBOARD_TOP, width: 400, height: 300 },
    });
  });
}

const DIALOGS: [string, (avoidKeyboard?: boolean) => ReactElement][] = [
  [
    'BottomSheet',
    (avoidKeyboard) => (
      <BottomSheet visible onClose={() => {}} avoidKeyboard={avoidKeyboard}>
        <Text>Content</Text>
      </BottomSheet>
    ),
  ],
  [
    'Modal',
    (avoidKeyboard) => (
      <Modal visible onClose={() => {}} avoidKeyboard={avoidKeyboard}>
        <Text>Content</Text>
      </Modal>
    ),
  ],
  [
    'InputPrompt',
    () => (
      <InputPrompt
        visible
        title="Rename"
        message="Content"
        onSubmit={() => {}}
        onCancel={() => {}}
      />
    ),
  ],
];

describe('Dialogs and the Android keyboard', () => {
  beforeEach(() => {
    jest.replaceProperty(Platform, 'OS', 'android');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe.each(DIALOGS)('GIVEN an open %s', (_name, renderDialog) => {
    describe('WHEN the keyboard covers the lower part of its window', () => {
      it('THEN the content moves above the keyboard', async () => {
        await renderWithTheme(renderDialog());
        await openKeyboard('Content', WINDOW_HEIGHT);

        expect(bottomPadding('Content')).toBe(WINDOW_HEIGHT - KEYBOARD_TOP);
      });
    });

    describe('WHEN the window already shrank to the top of the keyboard', () => {
      it('THEN no room is added a second time', async () => {
        await renderWithTheme(renderDialog());
        await openKeyboard('Content', KEYBOARD_TOP);

        expect(bottomPadding('Content')).toBe(0);
      });
    });
  });

  describe.each(DIALOGS.slice(0, 2))('GIVEN %s with avoidKeyboard off', (_name, renderDialog) => {
    describe('WHEN the keyboard opens', () => {
      it('THEN the content stays in place', async () => {
        await renderWithTheme(renderDialog(false));
        await openKeyboard('Content', WINDOW_HEIGHT);

        expect(bottomPadding('Content')).toBe(0);
      });
    });
  });
});
