import { render, screen } from '@testing-library/react';
import { withSpring } from 'react-native-reanimated';
import { PaginationDots, type PaginationDotsProps } from '../../src/primitives/PaginationDots';
import { NativeUIProvider } from '../../src/theme';
import { springOf } from '../../src/tokens/motion';
import {
  animatedStyleMock,
  captureTheme,
  evaluateAnimatedStyles,
  px,
  renderWithTheme,
} from '../test-utils';

function renderDots(props: PaginationDotsProps) {
  renderWithTheme(<PaginationDots testID="dots" {...props} />);

  return Array.from(screen.getByTestId('dots').children);
}

function changePage(before: PaginationDotsProps, after: PaginationDotsProps) {
  const row = (props: PaginationDotsProps) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>
      <PaginationDots {...props} />
    </NativeUIProvider>
  );
  const { rerender } = render(row(before));
  jest.mocked(withSpring).mockClear();

  rerender(row(after));
}

describe('PaginationDots', () => {
  describe('GIVEN a PaginationDots on the third step of five', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN one dot per step is drawn and only the third has the accent color', () => {
        const { border, primary } = captureTheme().colors;

        const dots = renderDots({ count: 5, current: 2 });

        expect(dots).toHaveLength(5);
        dots.forEach((dot, index) => {
          expect(dot).toHaveStyle({ backgroundColor: index === 2 ? primary : border });
        });
      });

      it('THEN an accessible label describing "step X of Y" is exposed', () => {
        renderWithTheme(<PaginationDots count={5} current={2} />);

        expect(screen.getByLabelText(/step 3 of 5/i)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a PaginationDots with a custom accessibilityLabel', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the custom label is used verbatim', () => {
        renderWithTheme(
          <PaginationDots count={3} current={0} accessibilityLabel="Carousel progress" />,
        );

        expect(screen.getByLabelText('Carousel progress')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN custom inactive and active dot colors', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN each color lands on its own kind of dot', () => {
        const dots = renderDots({
          count: 2,
          current: 1,
          color: '#000000',
          activeColor: '#00ff00',
        });

        expect(dots[0]).toHaveStyle({ backgroundColor: '#000000' });
        expect(dots[1]).toHaveStyle({ backgroundColor: '#00ff00' });
      });
    });
  });

  describe('GIVEN the dots of a settled row', () => {
    beforeEach(() => {
      evaluateAnimatedStyles();
    });

    afterEach(() => {
      animatedStyleMock().mockImplementation(() => ({}));
    });

    describe('WHEN the row uses the default sizes', () => {
      it('THEN the current dot is stretched to the active width and the others stay small', () => {
        const { activeWidth, dotWidth } = captureTheme().components.paginationDots;

        const dots = renderDots({ count: 2, current: 0 });

        expect(dots[0]).toHaveStyle({ width: px(activeWidth) });
        expect(dots[1]).toHaveStyle({ width: px(dotWidth) });
      });
    });

    describe('WHEN every size is set through props', () => {
      it('THEN the dots and the gap between them have those sizes', () => {
        const dots = renderDots({
          count: 2,
          current: 0,
          dotWidth: 7,
          activeWidth: 21,
          height: 9,
          gap: 11,
        });

        expect(screen.getByTestId('dots')).toHaveStyle({ gap: '11px' });
        expect(dots[0]).toHaveStyle({ width: '21px', height: '9px', borderRadius: '4.5px' });
        expect(dots[1]).toHaveStyle({ width: '7px', height: '9px', borderRadius: '4.5px' });
      });
    });
  });

  describe('GIVEN a row on the first of two pages', () => {
    describe('WHEN the app moves to the second page', () => {
      it('THEN one dot shrinks and the other one grows over the duration of the token', () => {
        const duration = captureTheme().components.paginationDots.durationMs;

        changePage({ count: 2, current: 0 }, { count: 2, current: 1 });

        const { stiffness } = springOf(duration, 0);
        const spring = expect.objectContaining({ stiffness });

        expect(jest.mocked(withSpring).mock.calls).toEqual([
          [0, spring],
          [1, spring],
        ]);
      });

      it('THEN nothing is animated when animated is false', () => {
        changePage(
          { count: 2, current: 0, animated: false },
          { count: 2, current: 1, animated: false },
        );

        expect(withSpring).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN dots on the last of five pages', () => {
    describe('WHEN the number of pages drops to two but `current` stays 4', () => {
      it('THEN the label, the range value and the active dot all describe page 2 of 2', () => {
        const { primary } = captureTheme().colors;

        changePage({ count: 5, current: 4 }, { count: 2, current: 4 });

        const row = screen.getByLabelText('Step 2 of 2');
        expect(row).toHaveAttribute('aria-valuenow', '1');
        expect(row).toHaveAttribute('aria-valuemax', '1');
        expect(row.lastChild).toHaveStyle({ backgroundColor: primary });
      });
    });
  });

  describe('GIVEN an index outside the pages', () => {
    describe('WHEN the component is rendered', () => {
      it.each([
        { current: -3, step: 1 },
        { current: 1.4, step: 2 },
        { current: 1.6, step: 3 },
        { current: Number.NaN, step: 1 },
        { current: Number.POSITIVE_INFINITY, step: 3 },
      ])('THEN the nearest page is announced ($current)', ({ current, step }) => {
        renderWithTheme(<PaginationDots count={3} current={current} />);

        expect(screen.getByLabelText(`Step ${step} of 3`)).toHaveAttribute(
          'aria-valuenow',
          String(step - 1),
        );
      });
    });
  });

  describe('GIVEN no pages at all', () => {
    describe('WHEN the component is rendered', () => {
      it.each([{ count: 0 }, { count: -2 }, { count: Number.NaN }])(
        'THEN no progress is announced (count $count)',
        ({ count }) => {
          renderWithTheme(<PaginationDots count={count} current={0} testID="dots" />);

          const row = screen.getByTestId('dots');
          expect(row).toBeEmptyDOMElement();
          expect(row).not.toHaveAttribute('role');
          expect(row).not.toHaveAttribute('aria-label');
          expect(row).not.toHaveAttribute('aria-valuenow');
        },
      );
    });
  });

  describe('GIVEN a single page', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN one dot is announced as step 1 of 1', () => {
        renderWithTheme(<PaginationDots count={1} current={0} />);

        expect(screen.getByLabelText('Step 1 of 1').childNodes).toHaveLength(1);
      });
    });
  });
});
