import { ScrollView } from 'react-native';
import type { NativeUIConfig } from '../../src/theme/types';
import { Tabs } from '../../src/components/Tabs';
import { NativeUIProvider } from '../../src/theme';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const TAB_COUNT = 12;
const TAB_WIDTH = 100;
const VIEWPORT_WIDTH = 320;
const CONTENT_WIDTH = TAB_COUNT * TAB_WIDTH;
const LAST_OFFSET = CONTENT_WIDTH - VIEWPORT_WIDTH;
const LIGHT: NativeUIConfig = { colorMode: 'light' };

const TABS = Array.from({ length: TAB_COUNT }, (_unused, index) => ({
  value: `tab-${index}`,
  label: `Long category name ${index}`,
  testID: `tab-${index}`,
}));

function scrollToMock(): jest.Mock {
  const candidate: unknown = Reflect.get(ScrollView.prototype, 'scrollTo');

  if (!jest.isMockFunction(candidate)) {
    throw new Error('the React Native Jest preset is expected to mock ScrollView');
  }

  return candidate;
}

function tabRow(value: string, tabs = TABS) {
  return (
    <Tabs
      accessibilityLabel="Categories"
      tabs={tabs}
      value={value}
      onChange={() => {}}
      scrollable
      testID="tabs"
    />
  );
}

function scrollView() {
  const [row] = screen.getByTestId('tabs').children;

  if (!row || typeof row === 'string') {
    throw new Error('the tab row is expected to render a scroll view');
  }

  return row;
}

interface LayoutOptions {
  viewportWidth?: number;
  xOf?: (index: number) => number;
}

async function layOut({ viewportWidth = VIEWPORT_WIDTH, xOf }: LayoutOptions = {}) {
  const position = xOf ?? ((index: number) => index * TAB_WIDTH);

  await fireEvent(scrollView(), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: viewportWidth, height: 44 } },
  });
  await fireEvent(scrollView(), 'contentSizeChange', CONTENT_WIDTH, 44);

  for (let index = 0; index < TAB_COUNT; index += 1) {
    await fireEvent(screen.getByTestId(`tab-${index}`), 'layout', {
      nativeEvent: { layout: { x: position(index), y: 0, width: TAB_WIDTH, height: 44 } },
    });
  }
}

async function scrollBy(event: string, x = 0) {
  await fireEvent(scrollView(), event, { nativeEvent: { contentOffset: { x, y: 0 } } });
}

async function select(value: string, config: NativeUIConfig = LIGHT) {
  await screen.rerender(<NativeUIProvider config={config}>{tabRow(value)}</NativeUIProvider>);
}

describe('Tabs scroll position', () => {
  beforeEach(() => {
    scrollToMock().mockClear();
  });

  describe('GIVEN twelve long tabs on a narrow phone with the last one selected', () => {
    describe('WHEN the row is laid out for the first time', () => {
      it('THEN the last tab is brought into view without animation', async () => {
        await renderWithTheme(tabRow('tab-11'));

        await layOut();

        expect(scrollToMock()).toHaveBeenLastCalledWith({ x: LAST_OFFSET, animated: false });
      });
    });

    describe('WHEN the phone is rotated and the viewport gets wider', () => {
      it('THEN the row settles once and does not keep measuring', async () => {
        await renderWithTheme(tabRow('tab-11'));
        await layOut();
        scrollToMock().mockClear();

        await layOut({ viewportWidth: 600 });

        expect(scrollToMock()).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN the first tab selected in a laid out row', () => {
    describe('WHEN the app selects the last tab', () => {
      it('THEN the row scrolls to it with animation', async () => {
        await renderWithTheme(tabRow('tab-0'));
        await layOut();
        scrollToMock().mockClear();

        await select('tab-11');

        expect(scrollToMock()).toHaveBeenCalledTimes(1);
        expect(scrollToMock()).toHaveBeenCalledWith({ x: LAST_OFFSET, animated: true });
      });
    });

    describe('WHEN the app selects a tab that is already visible', () => {
      it('THEN the row does not move', async () => {
        await renderWithTheme(tabRow('tab-0'));
        await layOut();
        scrollToMock().mockClear();

        await select('tab-2');

        expect(scrollToMock()).not.toHaveBeenCalled();
      });
    });

    describe('WHEN motion is reduced and the app selects the last tab', () => {
      it('THEN the row jumps without animation', async () => {
        const reduced: NativeUIConfig = { ...LIGHT, reduceAnimations: true };
        await renderWithTheme(tabRow('tab-0'), { config: reduced });
        await layOut();

        await select('tab-11', reduced);

        expect(scrollToMock()).toHaveBeenLastCalledWith({ x: LAST_OFFSET, animated: false });
      });
    });

    describe('WHEN the user is dragging the row while the selection changes', () => {
      it('THEN the row waits for the finger to lift', async () => {
        await renderWithTheme(tabRow('tab-0'));
        await layOut();
        await scrollBy('scrollBeginDrag');
        scrollToMock().mockClear();

        await select('tab-11');
        const callsDuringDrag = scrollToMock().mock.calls.length;
        await scrollBy('scroll', 40);
        await scrollBy('scrollEndDrag', 40);

        expect(callsDuringDrag).toBe(0);
        expect(scrollToMock()).toHaveBeenCalledWith({ x: LAST_OFFSET, animated: true });
      });
    });

    describe('WHEN the user scrolls the selected tab away and the layout changes', () => {
      it('THEN the row stays where the user left it', async () => {
        await renderWithTheme(tabRow('tab-0'));
        await layOut();
        await scrollBy('scrollBeginDrag');
        await scrollBy('scroll', 500);
        await scrollBy('scrollEndDrag', 500);
        scrollToMock().mockClear();

        await layOut({ viewportWidth: 330 });

        expect(scrollToMock()).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a right-to-left row, where the first tab sits at the right end', () => {
    describe('WHEN the last tab is selected', () => {
      it('THEN the row scrolls to the left end of the content', async () => {
        const xOf = (index: number) => CONTENT_WIDTH - (index + 1) * TAB_WIDTH;
        await renderWithTheme(tabRow('tab-0'));
        await layOut({ xOf });
        scrollToMock().mockClear();

        await select('tab-11');

        expect(scrollToMock()).toHaveBeenCalledWith({ x: 0, animated: true });
      });
    });
  });
});
