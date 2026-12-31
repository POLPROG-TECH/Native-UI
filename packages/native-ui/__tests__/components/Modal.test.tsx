import { Text } from 'react-native';
import { fireEvent, screen } from '@testing-library/react';
import { Modal, type ModalProps } from '../../src/components/Modal';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

function renderModal(props: Partial<ModalProps> = {}) {
  const onClose = jest.fn();
  renderWithTheme(
    <Modal visible onClose={onClose} testID="dialog" {...props}>
      {props.children ?? <Text>Body text</Text>}
    </Modal>,
  );

  return { onClose };
}

describe('Modal', () => {
  describe('GIVEN a Modal configured with visible={false}', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN its children are not present in the DOM', () => {
        renderModal({ visible: false });

        expect(screen.queryByText('Body text')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a visible Modal', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN it is a card on the surface color, no wider than the token allows', () => {
        const { colors, components } = captureTheme();
        const { width, maxWidth, padding, radius } = components.modal;

        renderModal();

        expect(screen.getByTestId('dialog')).toHaveStyle({
          backgroundColor: colors.surface,
          width: String(width),
          maxWidth: px(maxWidth),
          padding: px(padding),
          borderRadius: px(radius),
        });
      });

      it('THEN its own background color replaces the surface color', () => {
        renderModal({ backgroundColor: '#123456' });

        expect(screen.getByTestId('dialog')).toHaveStyle({ backgroundColor: '#123456' });
      });
    });
  });

  describe('GIVEN a Modal configured with a title and a footer', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN the title is a heading above the body', () => {
        const theme = captureTheme();

        renderModal({ title: 'Confirm' });

        const title = screen.getByRole('header');
        expect(screen.getByTestId('dialog')).toHaveTextContent('ConfirmBody text');
        expect(title).toHaveTextContent('Confirm');
        expect(title).toHaveStyle({
          ...typeface(theme.typography.h2),
          color: theme.colors.textPrimary,
          marginBottom: px(theme.components.modal.titleMarginBottom),
        });
      });

      it('THEN the footer is a row of actions at the end of the line below the body', () => {
        const { footerGap, footerMarginTop } = captureTheme().components.modal;

        renderModal({ footer: <Text>Actions</Text> });

        expect(screen.getByTestId('dialog')).toHaveTextContent('Body textActions');
        expect(screen.getByText('Actions').parentElement).toHaveStyle({
          flexDirection: 'row',
          justifyContent: 'flex-end',
          gap: px(footerGap),
          marginTop: px(footerMarginTop),
        });
      });
    });
  });

  describe('GIVEN a visible, dismissable Modal with an onClose spy', () => {
    describe('WHEN the backdrop is clicked', () => {
      it('THEN onClose is fired exactly once', () => {
        const { onClose } = renderModal();

        fireEvent.click(screen.getByRole('button', { name: 'Close' }));

        expect(onClose).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a visible Modal configured with dismissable={false}', () => {
    describe('WHEN the backdrop is clicked', () => {
      it('THEN onClose is never called and no dead button is announced', () => {
        const { onClose } = renderModal({ dismissable: false });

        fireEvent.click(screen.getByRole('button', { hidden: true }));

        expect(onClose).not.toHaveBeenCalled();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Modal composed with Header / Body / Footer children', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN every slot renders its children with the spacing of its part', () => {
        const { modal } = captureTheme().components;

        renderModal({
          children: (
            <>
              <Modal.Header testID="header">
                <Text>H</Text>
              </Modal.Header>
              <Modal.Body testID="body">
                <Text>B</Text>
              </Modal.Body>
              <Modal.Footer testID="footer">
                <Text>F</Text>
              </Modal.Footer>
            </>
          ),
        });

        expect(screen.getByTestId('dialog')).toHaveTextContent('HBF');
        expect(screen.getByTestId('header')).toHaveStyle({
          marginBottom: px(modal.headerMarginBottom),
        });
        expect(screen.getByTestId('body')).toHaveStyle({
          marginTop: px(modal.bodyMarginVertical),
          marginBottom: px(modal.bodyMarginVertical),
        });
        expect(screen.getByTestId('footer')).toHaveStyle({ marginTop: px(modal.footerMarginTop) });
      });
    });
  });
});
