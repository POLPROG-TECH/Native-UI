import { Dimensions, ScrollView, StyleSheet } from 'react-native';
import { SelectOptionList } from '../../src/components/select/SelectOptionList';
import { NativeUIProvider } from '../../src/theme';
import { act, captureTheme, fireEvent, render, screen } from './test-utils';

const PHONE = { width: 390, height: 844, scale: 3, fontScale: 1 };
const BATCHES = 8;
const LONGER_THAN_ONE_BATCH_MS = 100;

const ROW_HEIGHT = 50 + StyleSheet.hairlineWidth;

function createOptions(length: number) {
  return Array.from({ length }, (_unused, index) => ({
    value: `option-${index}`,
    label: `Option ${index}`,
  }));
}

function scrollToMock(): jest.Mock {
  const candidate: unknown = Reflect.get(ScrollView.prototype, 'scrollTo');

  if (!jest.isMockFunction(candidate)) {
    throw new Error('the React Native Jest preset is expected to mock ScrollView');
  }

  return candidate;
}

function optionList(length: number, chosen: number, query = '') {
  return (
    <NativeUIProvider config={{ colorMode: 'light' }}>
      <SelectOptionList
        options={createOptions(length).filter(({ label }) => label.endsWith(query))}
        selectedValues={[`option-${chosen}`]}
        optionRole="radio"
        onSelect={() => {}}
        query={query}
        footer={<></>}
        testID="list"
      />
    </NativeUIProvider>
  );
}

function drawnOptions(): number[] {
  return screen
    .getAllByRole('radio')
    .map(({ props }) => Number(String(props.accessibilityLabel).replace(/\D/g, '')));
}

async function drawRowsAround() {
  for (let batch = 0; batch < BATCHES; batch += 1) {
    await act(async () => jest.advanceTimersByTime(LONGER_THAN_ONE_BATCH_MS));
  }
}

async function scrollTo(y: number, contentHeight: number, height: number) {
  await fireEvent.scroll(screen.getByTestId('list'), {
    nativeEvent: {
      contentOffset: { x: 0, y },
      contentSize: { width: PHONE.width, height: contentHeight },
      layoutMeasurement: { width: PHONE.width, height },
    },
  });
  await drawRowsAround();
}

async function openOnPhone(length: number, chosen: number) {
  const { listMaxHeightRatio } = (await captureTheme()).components.select;

  await render(optionList(length, chosen));

  const list = screen.getByTestId('list');
  const contentHeight = length * ROW_HEIGHT;
  const height = Math.min(contentHeight, PHONE.height * listMaxHeightRatio);
  const layout = { x: 0, y: 0, width: PHONE.width, height };

  await fireEvent(list, 'layout', { nativeEvent: { layout } });
  await fireEvent(list, 'contentSizeChange', PHONE.width, contentHeight);

  const asked = Number(scrollToMock().mock.lastCall?.[0]?.y ?? 0);
  const offset = Math.min(asked, contentHeight - height);

  if (offset > 0) {
    await scrollTo(offset, contentHeight, height);
  } else {
    await drawRowsAround();
  }

  return { offset, height, scrollBackToTop: () => scrollTo(0, contentHeight, height) };
}

describe('SelectOptionList (real React Native renderer)', () => {
  const original = Dimensions.get('window');

  beforeEach(async () => {
    jest.useFakeTimers();
    scrollToMock().mockClear();
    await act(() => Dimensions.set({ window: PHONE, screen: PHONE }));
  });

  afterEach(async () => {
    jest.useRealTimers();
    await act(() => Dimensions.set({ window: original, screen: original }));
  });

  describe('GIVEN a long list whose choice is far from the top', () => {
    describe('WHEN it is drawn for the first time', () => {
      it('THEN it begins two options above the choice', async () => {
        await render(optionList(1000, 700));

        expect(drawnOptions()[0]).toBe(698);
        expect(drawnOptions().length).toBeLessThan(50);
      });
    });

    describe('WHEN a phone has laid it out', () => {
      it('THEN it stands at those options, with the ones above and below ready', async () => {
        const { offset } = await openOnPhone(1000, 700);

        expect(offset).toBeCloseTo(698 * ROW_HEIGHT);
        expect(drawnOptions()).toEqual(expect.arrayContaining([690, 697, 698, 700, 710]));
      });
    });

    describe('WHEN the user scrolls back to the top', () => {
      it('THEN the first options are there', async () => {
        const { scrollBackToTop } = await openOnPhone(1000, 700);

        await scrollBackToTop();

        expect(drawnOptions().slice(0, 3)).toEqual([0, 1, 2]);
      });
    });
  });

  describe('GIVEN a long list that stands at its choice', () => {
    describe('WHEN rows with longer labels are drawn above the visible ones', () => {
      it('THEN the phone is told to keep the visible ones in their place', async () => {
        await openOnPhone(1000, 700);

        expect(screen.getByTestId('list')).toHaveProp('maintainVisibleContentPosition', {
          minIndexForVisible: 1,
        });
      });
    });

    describe('WHEN the user searches', () => {
      it('THEN the results begin at the top', async () => {
        await openOnPhone(1000, 700);

        await screen.rerender(optionList(1000, 700, '9'));

        expect(drawnOptions().slice(0, 3)).toEqual([9, 19, 29]);
        expect(scrollToMock()).toHaveBeenLastCalledWith({ y: 0, animated: false });
      });
    });

    describe('WHEN the user searches before the list has moved to the choice', () => {
      it('THEN the results begin at the top all the same', async () => {
        await render(optionList(1000, 700));

        await screen.rerender(optionList(1000, 700, '9'));

        expect(drawnOptions().slice(0, 3)).toEqual([9, 19, 29]);
      });
    });

    describe('WHEN the user clears the search', () => {
      it('THEN the options begin at the top and the next ones follow', async () => {
        const { height } = await openOnPhone(1000, 700);
        await screen.rerender(optionList(1000, 700, '9'));
        await scrollTo(0, 100 * ROW_HEIGHT, height);

        await screen.rerender(optionList(1000, 700));
        await fireEvent(
          screen.getByTestId('list'),
          'contentSizeChange',
          PHONE.width,
          1000 * ROW_HEIGHT,
        );
        await drawRowsAround();

        expect(drawnOptions().slice(0, 21)).toEqual(Array.from({ length: 21 }, (_u, i) => i));
      });
    });
  });

  describe('GIVEN a list that fits on the screen', () => {
    describe('WHEN it opens with its last option chosen', () => {
      it('THEN it shows every option', async () => {
        await openOnPhone(4, 3);

        expect(drawnOptions()).toEqual([0, 1, 2, 3]);
      });
    });
  });

  describe('GIVEN a long list whose choice is one of the first options', () => {
    describe('WHEN it opens', () => {
      it('THEN it stands at the top', async () => {
        const { offset } = await openOnPhone(60, 2);

        expect(offset).toBe(0);
        expect(drawnOptions().slice(0, 3)).toEqual([0, 1, 2]);
      });
    });
  });
});
