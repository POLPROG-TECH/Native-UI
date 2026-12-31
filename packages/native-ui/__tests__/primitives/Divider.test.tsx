import { screen } from '@testing-library/react';
import { Divider } from '../../src/primitives/Divider';
import { captureTheme, px, renderWithTheme } from '../test-utils';

describe('Divider', () => {
  describe('GIVEN a Divider without props', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it is a line in the divider color, as thick as the token says', () => {
        const { colors, components } = captureTheme();

        renderWithTheme(<Divider testID="line" />);

        expect(screen.getByTestId('line')).toHaveStyle({
          backgroundColor: colors.divider,
          height: px(components.divider.thickness),
          marginLeft: '0px',
          marginRight: '0px',
        });
      });

      it('THEN it is hidden from screen readers, because it only decorates', () => {
        renderWithTheme(<Divider testID="line" />);

        expect(screen.getByTestId('line')).toHaveAttribute('aria-hidden', 'true');
        expect(screen.queryByRole('separator')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Divider with an inset of 24', () => {
    describe('WHEN it is rendered', () => {
      it('THEN both ends stay 24 points away from the edges', () => {
        renderWithTheme(<Divider testID="line" inset={24} />);

        expect(screen.getByTestId('line')).toHaveStyle({ marginLeft: '24px', marginRight: '24px' });
      });
    });
  });
});
