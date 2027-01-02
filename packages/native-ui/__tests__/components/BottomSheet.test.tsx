import { Text } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react';
import { BottomSheet, type BottomSheetProps } from '../../src/components/BottomSheet';
import { NativeUIProvider } from '../../src/theme';
import { SHEET_FOOTER_LAYOUT, type SheetFooterLayout } from '../../src/tokens/components/overlays';
import { captureTheme, px, renderWithTheme } from '../test-utils';

function renderSheet(props: Partial<BottomSheetProps> = {}) {
  const onClose = jest.fn();
  renderWithTheme(
    <BottomSheet visible onClose={onClose} testID="sheet" {...props}>
      {props.children ?? <Text>Body</Text>}
    </BottomSheet>,
  );

  return { onClose };
}

describe('BottomSheet', () => {
  describe('GIVEN a BottomSheet configured with visible={false}', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN the children are not present in the DOM', () => {
        renderSheet({ visible: false });

        expect(screen.queryByText('Body')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a visible BottomSheet composed with Header / Body / Footer children', () => {
    describe('WHEN the component is mounted', () => {
      it('THEN every slot renders its children with the padding of its part', () => {
        const { bottomSheet: tokens } = captureTheme().components;
        const sides = {
          paddingLeft: px(tokens.paddingHorizontal),
          paddingRight: px(tokens.paddingHorizontal),
        };

        renderSheet({
          children: (
            <>
              <BottomSheet.Header testID="header">
                <Text>H</Text>
              </BottomSheet.Header>
              <BottomSheet.Body testID="body">
                <Text>B</Text>
              </BottomSheet.Body>
              <BottomSheet.Footer testID="footer">
                <Text>F</Text>
              </BottomSheet.Footer>
            </>
          ),
        });

        expect(screen.getByTestId('sheet')).toHaveTextContent('HBF');
        expect(screen.getByTestId('header')).toHaveStyle({
          ...sides,
          paddingTop: px(tokens.headerPaddingTop),
          paddingBottom: px(tokens.headerPaddingBottom),
        });
        expect(screen.getByTestId('body')).toHaveStyle({
          ...sides,
          paddingTop: px(tokens.bodyPaddingVertical),
          paddingBottom: px(tokens.bodyPaddingVertical),
        });
        expect(screen.getByTestId('footer')).toHaveStyle({
          ...sides,
          gap: px(tokens.footerGap),
          paddingTop: px(tokens.footerPaddingTop),
          paddingBottom: px(tokens.footerPaddingBottom),
        });
      });
    });
  });

  describe('GIVEN a visible BottomSheet with an onClose spy', () => {
    describe('WHEN the backdrop element is clicked', () => {
      it('THEN onClose is called once', () => {
        const { onClose } = renderSheet();

        fireEvent.click(screen.getByRole('button', { name: 'Close' }));

        expect(onClose).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a visible, non-dismissable BottomSheet', () => {
    describe('WHEN the backdrop is clicked', () => {
      it('THEN onClose is never called and no dead button is announced', () => {
        const { onClose } = renderSheet({ dismissable: false });

        fireEvent.click(screen.getByRole('button', { hidden: true }));

        expect(onClose).not.toHaveBeenCalled();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
      });
    });
  });
});

describe('BottomSheet that changes while it is open', () => {
  describe('GIVEN a form in the header', () => {
    describe('WHEN the sheet must not be closed for a moment', () => {
      it('THEN the form keeps what was typed', () => {
        const sheet = (dismissable: boolean) => (
          <NativeUIProvider>
            <BottomSheet visible onClose={jest.fn()} dismissable={dismissable}>
              <BottomSheet.Header>
                <input aria-label="Name" />
              </BottomSheet.Header>
            </BottomSheet>
          </NativeUIProvider>
        );
        const { rerender } = render(sheet(true));

        fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Anna' } });
        rerender(sheet(false));

        expect(screen.getByLabelText('Name')).toHaveValue('Anna');
      });
    });
  });
});

describe('BottomSheet tokens and layout', () => {
  describe('GIVEN a provider overriding the bottom sheet tokens', () => {
    describe('WHEN the sheet container is inspected', () => {
      it('THEN the token values are used', () => {
        renderWithTheme(
          <BottomSheet visible onClose={() => {}} testID="sheet">
            <Text>Body</Text>
          </BottomSheet>,
          {
            config: {
              colorMode: 'light',
              components: { bottomSheet: { radius: 28, backgroundColor: '#123456' } },
            },
          },
        );

        const sheet = screen.getByTestId('sheet');

        expect(sheet).toHaveStyle({ borderTopLeftRadius: '28px', backgroundColor: '#123456' });
      });
    });
  });

  describe('GIVEN the default bottom sheet tokens', () => {
    describe('WHEN the sheet container is inspected', () => {
      it('THEN it fills the width up to 640 points and centers beyond that', () => {
        renderWithTheme(
          <BottomSheet visible onClose={() => {}} testID="sheet">
            <Text>Body</Text>
          </BottomSheet>,
        );

        const sheet = screen.getByTestId('sheet');

        expect(sheet).toHaveStyle({ width: '100%', maxWidth: '640px', alignSelf: 'center' });
      });
    });
  });

  describe('GIVEN a provider overriding the sheet maxWidth token', () => {
    describe('WHEN the sheet container is inspected', () => {
      it('THEN the sheet is capped at the token width', () => {
        renderWithTheme(
          <BottomSheet visible onClose={() => {}} testID="sheet">
            <Text>Body</Text>
          </BottomSheet>,
          { config: { colorMode: 'light', components: { bottomSheet: { maxWidth: 520 } } } },
        );

        const sheet = screen.getByTestId('sheet');

        expect(sheet).toHaveStyle({ maxWidth: '520px' });
      });
    });
  });

  describe('GIVEN a footer with two actions', () => {
    function renderFooter(layout: SheetFooterLayout) {
      renderSheet({
        children: (
          <BottomSheet.Footer layout={layout} testID="footer">
            <Text>One</Text>
            <Text>Two</Text>
          </BottomSheet.Footer>
        ),
      });
      const footer = screen.getByTestId('footer');

      return { footer, items: Array.from(footer.children) };
    }

    describe('WHEN its layout is "row"', () => {
      it('THEN the actions keep their width at the end of the line', () => {
        const { footer, items } = renderFooter(SHEET_FOOTER_LAYOUT.row);

        expect(footer).toHaveStyle({ flexDirection: 'row', justifyContent: 'flex-end' });
        expect(items).toHaveLength(2);
        items.forEach((item) => {
          expect(item).not.toHaveStyle({ flex: 1 });
        });
      });
    });

    describe('WHEN its layout is "fill"', () => {
      it('THEN the actions share the line in equal parts', () => {
        const { footer, items } = renderFooter(SHEET_FOOTER_LAYOUT.fill);

        expect(footer).toHaveStyle({ flexDirection: 'row' });
        expect(items).toHaveLength(2);
        items.forEach((item) => {
          expect(item).toHaveStyle({ flex: 1 });
        });
      });
    });

    describe('WHEN its layout is "stacked"', () => {
      it('THEN the actions stand below each other at full width', () => {
        const { footer } = renderFooter(SHEET_FOOTER_LAYOUT.stacked);

        expect(footer).toHaveStyle({ flexDirection: 'column', alignItems: 'stretch' });
      });
    });
  });

  describe('GIVEN tokens that make every footer stacked', () => {
    describe('WHEN the footer is inspected', () => {
      it('THEN the token layout applies without a prop', () => {
        renderWithTheme(
          <BottomSheet visible onClose={() => {}}>
            <BottomSheet.Footer testID="footer">
              <Text>Only</Text>
            </BottomSheet.Footer>
          </BottomSheet>,
          {
            config: {
              colorMode: 'light',
              components: { bottomSheet: { footerLayout: 'stacked' } },
            },
          },
        );

        const footer = screen.getByTestId('footer');

        expect(footer).toHaveStyle({ flexDirection: 'column' });
      });
    });
  });

  describe('GIVEN Polish labels', () => {
    describe('WHEN the backdrop is looked up by its accessible name', () => {
      it('THEN the localized label is used', () => {
        renderWithTheme(
          <BottomSheet visible onClose={() => {}}>
            <Text>Body</Text>
          </BottomSheet>,
          { config: { colorMode: 'light', labels: { close: 'Zamknij' } } },
        );

        const backdrop = screen.getByRole('button', { name: 'Zamknij' });

        expect(backdrop).toBeInTheDocument();
      });
    });
  });
});
