import { Spinner } from '../../src/components/Spinner';
import { SPINNER_SIZE } from '../../src/components/spinner/types';
import { captureTheme, renderWithTheme, screen } from './test-utils';

describe('Spinner (real React Native renderer)', () => {
  describe('GIVEN a spinner without a label', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN it is named by the library loading label', async () => {
        const { loadingIndicator } = (await captureTheme()).labels;
        await renderWithTheme(<Spinner />);

        expect(screen.getByLabelText(loadingIndicator)).toHaveProp(
          'accessibilityRole',
          'progressbar',
        );
      });
    });
  });

  describe('GIVEN a spinner with a visible label', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the label names it', async () => {
        await renderWithTheme(<Spinner label="Syncing" />);

        expect(screen.getByLabelText('Syncing')).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN each spinner size', () => {
    describe('WHEN it is rendered', () => {
      it.each(Object.values(SPINNER_SIZE))(
        'THEN the platform indicator has that size and the accent color (%s)',
        async (size) => {
          const { primary } = (await captureTheme()).colors;
          await renderWithTheme(<Spinner testID="spinner" size={size} />);

          const [indicator] = screen.getByTestId('spinner').children;

          expect(indicator).toHaveProp('size', size);
          expect(indicator).toHaveProp('color', primary);
        },
      );
    });

    describe('WHEN the size is left out', () => {
      it('THEN the indicator is large', async () => {
        await renderWithTheme(<Spinner testID="spinner" />);

        expect(screen.getByTestId('spinner').children[0]).toHaveProp('size', 'large');
      });
    });
  });
});
