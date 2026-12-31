import { screen } from '@testing-library/react';
import { Spinner } from '../../src/components/Spinner';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

describe('Spinner', () => {
  describe('GIVEN a Spinner that wraps the platform indicator', () => {
    describe('WHEN a screen reader looks for progress bars', () => {
      it('THEN it finds one, with a name', () => {
        renderWithTheme(<Spinner />);

        expect(screen.getAllByRole('progressbar')).toHaveLength(1);
        expect(screen.getByRole('progressbar')).toHaveAccessibleName('Loading');
      });
    });
  });

  describe('GIVEN a Spinner with a custom label', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the label is body text under the spinner and also its accessible name', () => {
        const theme = captureTheme();

        renderWithTheme(<Spinner label="Fetching..." />);

        expect(screen.getByRole('progressbar')).toHaveAccessibleName('Fetching...');
        expect(screen.getByText('Fetching...')).toHaveStyle({
          ...typeface(theme.typography.body),
          color: theme.colors.textSecondary,
          marginTop: px(theme.components.spinner.labelMarginTop),
        });
      });
    });

    describe('WHEN it also has an accessibilityLabel', () => {
      it('THEN screen readers get that name and the label stays visible', () => {
        renderWithTheme(<Spinner label="Fetching..." accessibilityLabel="Fetching 12 orders" />);

        expect(screen.getByRole('progressbar')).toHaveAccessibleName('Fetching 12 orders');
        expect(screen.getByText('Fetching...')).toBeInTheDocument();
      });
    });
  });
});
