import { PaginationDots } from '../../src/primitives/PaginationDots';
import { NativeUIProvider } from '../../src/theme';
import { animatedStyleMock, captureTheme, render } from '../test-utils';

const PAGES = 3;

const dots = (current: number) => (
  <NativeUIProvider config={{ colorMode: 'light' }}>
    <PaginationDots count={PAGES} current={current} />
  </NativeUIProvider>
);

function settledStyles(): object[] {
  return animatedStyleMock()
    .mock.calls.slice(-PAGES)
    .map(([updater]) => updater());
}

describe('PaginationDots animation', () => {
  describe('GIVEN a row on its first page', () => {
    describe('WHEN the last page becomes the current one', () => {
      it('THEN its dot stretches and the first one shrinks back', () => {
        const { colors, components } = captureTheme();
        const { dotWidth, activeWidth } = components.paginationDots;
        const small = { width: dotWidth, backgroundColor: colors.border };
        const wide = { width: activeWidth, backgroundColor: colors.primary };
        const { rerender } = render(dots(0));
        const before = settledStyles();

        rerender(dots(PAGES - 1));

        expect(before).toEqual([wide, small, small]);
        expect(settledStyles()).toEqual([small, small, wide]);
      });
    });
  });
});
