import { useState, type ReactNode } from 'react';
import { Text } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { AnimatedList } from '../../src/components/AnimatedList';
import { Button } from '../../src/components/Button';
import { useListRows } from '../../src/components/animatedList/useListRows';
import { useRowStyle, useRowTop } from '../../src/components/animatedList/useRowMotion';
import { NativeUIProvider } from '../../src/theme';
import { layOut } from '../shared/layOut';
import {
  act,
  animatedStyleMock,
  captureTheme,
  css,
  evaluateAnimatedStyles,
  fireEvent,
  render,
  renderHook,
  renderWithTheme,
  screen,
  WITHOUT_MOTION,
} from '../test-utils';

const { exitDurationMs } = captureTheme().components.animatedList;
const ROW_HEIGHT = 50;

function Tasks({ next }: { next: ReadonlyArray<string> }) {
  const [tasks, setTasks] = useState<ReadonlyArray<string>>(['Rent', 'Plants', 'Train']);

  return (
    <>
      <Button title="Change" onPress={() => setTasks(next)} />
      <AnimatedList
        data={tasks}
        keyExtractor={(task) => task}
        renderItem={(task, index) => <Text>{`${index} ${task}`}</Text>}
      />
    </>
  );
}

function Themed({ children }: { children: ReactNode }) {
  return <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>;
}

const change = () => fireEvent.click(screen.getByRole('button', { name: 'Change' }));

describe('AnimatedList', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a list on the screen', () => {
    describe('WHEN a row is removed', () => {
      it('THEN it fades out hidden from screen readers and is gone after that', () => {
        renderWithTheme(<Tasks next={['Rent', 'Train']} />);

        change();

        expect(screen.getByText('1 Plants')).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(2);

        act(() => jest.advanceTimersByTime(exitDurationMs));

        expect(screen.queryByText('1 Plants')).not.toBeInTheDocument();
        expect(screen.getByText('1 Train')).toBeInTheDocument();
      });
    });

    describe('WHEN its parent renders all the time while a row leaves', () => {
      it('THEN the row still goes after its time', () => {
        const list = (data: string[]) => (
          <AnimatedList
            data={data}
            keyExtractor={(task) => task}
            renderItem={(task) => <Text>{task}</Text>}
          />
        );
        const both = ['Rent', 'Plants'];
        const one = ['Rent'];
        const { rerender } = render(list(both), { wrapper: Themed });

        rerender(list(one));
        act(() => jest.advanceTimersByTime(exitDurationMs / 2));
        rerender(list(one));
        act(() => jest.advanceTimersByTime(exitDurationMs / 2));

        expect(screen.queryByText('Plants')).not.toBeInTheDocument();
      });
    });

    describe('WHEN every row changes its place', () => {
      it('THEN screen readers meet them in the new order at once', () => {
        renderWithTheme(<Tasks next={['Train', 'Plants', 'Rent']} />);

        change();

        expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual([
          '0 Train',
          '1 Plants',
          '2 Rent',
        ]);
      });
    });
  });

  describe('GIVEN an app with reduced motion', () => {
    describe('WHEN a row is removed', () => {
      it('THEN it is gone at once', () => {
        renderWithTheme(<Tasks next={['Rent']} />, WITHOUT_MOTION);

        change();

        expect(screen.queryByText('1 Plants')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN rows that lie in the normal flow', () => {
    describe('WHEN the last of them is measured', () => {
      it('THEN each one gets a place of its own', () => {
        const data = ['a', 'b'];
        const { result } = renderHook(() => useListRows({ data, keyExtractor: (key) => key }), {
          wrapper: Themed,
        });

        act(() => result.current.onMeasure('a', ROW_HEIGHT));

        expect(result.current.isPlaced).toBe(false);

        act(() => result.current.onMeasure('b', ROW_HEIGHT));

        expect(result.current.isPlaced).toBe(true);
      });
    });
  });

  describe('GIVEN a measured list', () => {
    describe('WHEN a new row comes in', () => {
      it('THEN nobody sees it before its height is known', () => {
        evaluateAnimatedStyles();
        renderWithTheme(<Tasks next={['Rent', 'Plants', 'Train', 'Dentist']} />);
        screen.getAllByRole('listitem').forEach((row) => layOut(row, { height: ROW_HEIGHT }));

        change();

        const added = screen.getAllByRole('listitem').pop();

        expect(added).toHaveStyle(css({ opacity: '0' }));

        layOut(added, { height: ROW_HEIGHT });
        layOut(added, { height: ROW_HEIGHT + 1 });

        expect(added).toHaveStyle(css({ opacity: '1' }));
      });
    });
  });

  describe('GIVEN a row in the hand of the user', () => {
    describe('WHEN it is carried above the list', () => {
      it('THEN it stays out of the flow', () => {
        evaluateAnimatedStyles();

        const { result } = renderHook(
          () =>
            useRowStyle({
              top: useSharedValue(-12),
              lift: useSharedValue(1),
              isHere: true,
              isPlaced: true,
            }),
          { wrapper: Themed },
        );

        expect(result.current).toMatchObject({
          position: 'absolute',
          transform: [{ translateY: -12 }, expect.anything()],
        });
      });
    });
  });

  describe('GIVEN a row with a place', () => {
    describe('WHEN its place changes, and when a finger takes it', () => {
      it('THEN it moves there, and stays with the finger', () => {
        const { result, rerender } = renderHook(
          ({ target }: { target: number | null }) => useRowTop(target),
          { wrapper: Themed, initialProps: { target: 60 as number | null } },
        );

        expect(result.current.get()).toBe(60);

        rerender({ target: 120 });

        expect(result.current.get()).toBe(120);

        rerender({ target: null });

        expect(result.current.get()).toBe(120);
      });
    });
  });
});
