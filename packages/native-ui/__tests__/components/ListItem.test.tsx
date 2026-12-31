import { screen, fireEvent } from '@testing-library/react';
import { Text } from 'react-native';
import { ListItem } from '../../src/components/ListItem';
import { captureTheme, glyphMarkup, px, renderWithTheme, typeface } from '../test-utils';

describe('ListItem', () => {
  describe('GIVEN a ListItem with a title, a subtitle and a value', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the title stands out and the other two texts are quieter', () => {
        const { colors, typography } = captureTheme();

        renderWithTheme(<ListItem title="Storage" subtitle="Photos" value="42 GB" testID="row" />);

        expect(screen.getByTestId('row')).toHaveTextContent('StoragePhotos42 GB');
        expect(screen.getByText('Storage')).toHaveStyle({
          ...typeface(typography.body),
          color: colors.textPrimary,
        });
        [screen.getByText('Photos'), screen.getByText('42 GB')].forEach((text) => {
          expect(text).toHaveStyle({
            ...typeface(typography.bodySmall),
            color: colors.textTertiary,
          });
        });
      });
    });
  });

  describe('GIVEN a ListItem followed by another row', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN it keeps a distance, which the last row can leave out', () => {
        const { marginBottom } = captureTheme().components.listItem;

        renderWithTheme(
          <>
            <ListItem title="Alpha" testID="alpha" />
            <ListItem title="Omega" testID="omega" omitSpacing />
          </>,
        );

        const [alpha, omega] = ['alpha', 'omega'].map((id) => screen.getByTestId(id).firstChild);
        expect(alpha).toHaveStyle({ marginBottom: px(marginBottom) });
        expect(omega).toHaveStyle({ marginBottom: '0px' });
      });
    });
  });

  describe('GIVEN a ListItem with a mocked onPress callback', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onPress is called exactly once', () => {
        const onPress = jest.fn();
        renderWithTheme(<ListItem title="Tap me" onPress={onPress} />);

        fireEvent.click(screen.getByLabelText('Tap me'));

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a pressable ListItem and one that only shows something', () => {
    describe('WHEN both are rendered', () => {
      it('THEN only the pressable one has a chevron', () => {
        const { colors, components } = captureTheme();
        const chevron = glyphMarkup({
          name: 'chevronRight',
          size: components.listItem.chevronSize,
          color: colors.textTertiary,
          testID: 'link-chevron',
        });

        renderWithTheme(
          <>
            <ListItem title="Go" onPress={() => {}} testID="link" />
            <ListItem title="Version" testID="info" />
          </>,
        );

        expect(screen.getByTestId('link')).toContainHTML(chevron);
        expect(screen.queryByTestId('info-chevron')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a pressable ListItem with a custom trailing element', () => {
    describe('WHEN the trailing element is rendered', () => {
      it('THEN only the trailing element is present and no default chevron', () => {
        renderWithTheme(
          <ListItem title="Go" onPress={() => {}} trailing={<Text>NEXT</Text>} testID="row" />,
        );

        expect(screen.getByText('NEXT')).toBeInTheDocument();
        expect(screen.queryByTestId('row-chevron')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a ListItem supplying both an icon node and a renderIcon render prop', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN only the render prop output is present', () => {
        renderWithTheme(
          <ListItem
            title="Icons"
            icon={<Text>RAW</Text>}
            renderIcon={() => <Text>RENDERED</Text>}
          />,
        );

        expect(screen.getByText('RENDERED')).toBeInTheDocument();
        expect(screen.queryByText('RAW')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a ListItem supplying both a trailing node and a renderTrailing render prop', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN only the render prop output is present', () => {
        renderWithTheme(
          <ListItem
            title="Trail"
            trailing={<Text>RAW</Text>}
            renderTrailing={() => <Text>RENDERED</Text>}
          />,
        );

        expect(screen.getByText('RENDERED')).toBeInTheDocument();
        expect(screen.queryByText('RAW')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a pressable ListItem with a custom chevron renderer', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the custom chevron is present and the default icon is not', () => {
        renderWithTheme(
          <ListItem
            title="Custom"
            onPress={() => {}}
            renderChevron={() => <Text>▶</Text>}
            testID="row"
          />,
        );

        expect(screen.getByText('▶')).toBeInTheDocument();
        expect(screen.queryByTestId('row-chevron')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled ListItem with a mocked onPress', () => {
    describe('WHEN the list item is queried by its title', () => {
      it('THEN it is announced as an unavailable button and ignores the press', () => {
        const onPress = jest.fn();
        renderWithTheme(<ListItem title="Nope" onPress={onPress} disabled />);

        const row = screen.getByRole('button', { name: 'Nope' });
        fireEvent.click(row);

        expect(row).toHaveAttribute('aria-disabled', 'true');
        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a destructive ListItem', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN its title has the color of errors', () => {
        renderWithTheme(<ListItem title="Delete" destructive onPress={() => {}} />);

        expect(screen.getByText('Delete')).toHaveStyle({ color: captureTheme().colors.errorText });
      });
    });
  });
});
