import { act, screen } from '@testing-library/react';
import { Toast, toast } from '../../src/components/Toast';
import { renderWithTheme } from '../test-utils';

describe('toast singleton facade', () => {
  describe('GIVEN a mounted <Toast /> root', () => {
    describe('WHEN code outside React shows a toast and hides it again', () => {
      it('THEN the toast appears and disappears', () => {
        renderWithTheme(<Toast />);

        act(() => toast.show({ message: 'Uploading', duration: 0 }));

        expect(screen.getByText('Uploading')).toBeInTheDocument();

        act(() => toast.hide());

        expect(screen.queryByText('Uploading')).not.toBeInTheDocument();
      });
    });

    describe('WHEN a second toast is shown before the first one is gone', () => {
      it('THEN only the newer one is on screen', () => {
        renderWithTheme(<Toast />);

        act(() => toast.show({ message: 'Uploading', duration: 0 }));
        act(() => toast.show({ message: 'Uploaded', duration: 0 }));

        expect(screen.queryByText('Uploading')).not.toBeInTheDocument();
        expect(screen.getByText('Uploaded')).toBeInTheDocument();
      });
    });
  });
});
