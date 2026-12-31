import { screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { ListSection, type ListSectionProps } from '../../src/components/ListSection';
import { ListItem } from '../../src/components/ListItem';
import { captureTheme, px, renderWithTheme, TRANSPARENT, typeface } from '../test-utils';

function renderSection(props: Partial<ListSectionProps>, rows: ReactNode) {
  renderWithTheme(
    <ListSection testID="section" {...props}>
      {rows}
    </ListSection>,
  );

  return screen.getByTestId('section');
}

function layoutOf(...rowIDs: string[]) {
  const rows = rowIDs.map((id) => screen.getByTestId(id));
  const body = rows[0]?.parentElement;
  const dividers = Array.from(body?.children ?? []).filter(
    (child) => !rows.some((row) => row === child),
  );

  return { body, dividers, surfaces: rows.map((row) => row.firstElementChild) };
}

describe('ListSection', () => {
  describe('GIVEN a ListSection with a title and a footer', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the title is a quiet uppercase heading above the rows', () => {
        const { colors, typography } = captureTheme();

        const section = renderSection({ title: 'Account' }, <ListItem title="Profile" />);

        expect(section).toHaveTextContent('AccountProfile');
        expect(screen.getByRole('header')).toHaveTextContent('Account');
        expect(screen.getByRole('header')).toHaveStyle({
          ...typeface(typography.overline),
          color: colors.textTertiary,
          textTransform: 'uppercase',
        });
      });

      it('THEN the footer is a quiet note below the rows', () => {
        const { colors, typography } = captureTheme();

        const section = renderSection({ footer: 'Need help?' }, <ListItem title="Profile" />);

        expect(section).toHaveTextContent('ProfileNeed help?');
        expect(screen.getByText('Need help?')).toHaveStyle({
          ...typeface(typography.caption),
          color: colors.textTertiary,
        });
      });
    });
  });

  describe('GIVEN a ListSection that is not grouped', () => {
    describe('WHEN it has several rows', () => {
      it('THEN every row is a card of its own without dividers', () => {
        const { colors, components } = captureTheme();

        renderSection({}, [
          <ListItem key="a" title="Alpha" testID="alpha" />,
          <ListItem key="b" title="Beta" testID="beta" />,
        ]);

        const { body, dividers, surfaces } = layoutOf('alpha', 'beta');
        expect(body).toHaveStyle({ backgroundColor: TRANSPARENT });
        expect(dividers).toEqual([]);
        surfaces.forEach((surface) => {
          expect(surface).toHaveStyle({
            backgroundColor: colors.surface,
            borderRadius: px(components.listItem.radius),
          });
        });
      });
    });
  });

  describe('GIVEN a grouped ListSection', () => {
    describe('WHEN it has several rows', () => {
      it('THEN they share one card, with a hairline between each pair', () => {
        const { colors, components } = captureTheme();

        renderSection({ grouped: true }, [
          <ListItem key="a" title="Alpha" testID="alpha" />,
          <ListItem key="b" title="Beta" testID="beta" />,
          <ListItem key="c" title="Gamma" testID="gamma" />,
        ]);

        const { body, dividers, surfaces } = layoutOf('alpha', 'beta', 'gamma');
        expect(body).toHaveStyle({
          backgroundColor: colors.surface,
          borderRadius: px(components.listSection.groupedRadius),
        });
        surfaces.forEach((surface) => {
          expect(surface).toHaveStyle({ backgroundColor: TRANSPARENT });
        });
        expect(dividers).toHaveLength(2);
        dividers.forEach((divider) => {
          expect(divider).toHaveStyle({
            height: px(components.divider.thickness),
            backgroundColor: colors.divider,
          });
        });
      });
    });

    describe('WHEN one row hides its divider', () => {
      it('THEN no hairline follows that row', () => {
        renderSection({ grouped: true }, [
          <ListItem key="a" title="Alpha" testID="alpha" hideDivider />,
          <ListItem key="b" title="Beta" testID="beta" />,
          <ListItem key="c" title="Gamma" testID="gamma" />,
        ]);

        const { dividers } = layoutOf('alpha', 'beta', 'gamma');
        expect(dividers).toHaveLength(1);
        expect(screen.getByTestId('alpha').nextElementSibling).toBe(screen.getByTestId('beta'));
      });
    });
  });
});
