import { Platform } from 'react-native';
import { InputPrompt } from '../../src/components/InputPrompt';
import { act, fireEvent, renderWithTheme, screen } from './test-utils';

const FIELD = 'New name';
const LONGER_THAN_ANY_DELAY_MS = 1000;

const fieldMethods: { focus: jest.Mock; blur: jest.Mock } = jest.requireActual(
  '@react-native/jest-preset/jest/MockNativeMethods',
).default;

async function renderPrompt() {
  return renderWithTheme(
    <InputPrompt visible title="Rename" message={FIELD} onSubmit={() => {}} onCancel={() => {}} />,
  );
}

async function showWindow() {
  let element: ReturnType<typeof screen.getByLabelText> | null = screen.getByLabelText(FIELD);

  while (element && !element.props.onShow) {
    element = element.parent;
  }

  if (!element) {
    throw new Error('No modal around the field listens to "show"');
  }

  await fireEvent(element, 'show');
}

describe('InputPrompt and the Android keyboard', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.replaceProperty(Platform, 'OS', 'android');
    fieldMethods.focus.mockClear();
    fieldMethods.blur.mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('GIVEN a prompt whose field Android focused without opening the keyboard', () => {
    describe('WHEN its window is shown', () => {
      it('THEN the field loses the focus and gets it again, which opens the keyboard', async () => {
        await renderPrompt();
        await showWindow();
        await act(async () => jest.advanceTimersByTime(LONGER_THAN_ANY_DELAY_MS));

        expect(fieldMethods.blur).toHaveBeenCalledTimes(1);
        expect(fieldMethods.focus).toHaveBeenCalledTimes(1);
        expect(fieldMethods.blur.mock.invocationCallOrder[0]).toBeLessThan(
          fieldMethods.focus.mock.invocationCallOrder[0] ?? 0,
        );
      });
    });

    describe('WHEN it is closed before the window has the focus', () => {
      it('THEN nothing is focused later', async () => {
        const { unmount } = await renderPrompt();
        await showWindow();
        await unmount();
        await act(async () => jest.advanceTimersByTime(LONGER_THAN_ANY_DELAY_MS));

        expect(fieldMethods.focus).not.toHaveBeenCalled();
      });
    });
  });
});
