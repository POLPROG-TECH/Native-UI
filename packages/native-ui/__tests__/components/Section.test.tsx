import { screen } from '@testing-library/react';
import { Text } from 'react-native';
import { Section } from '../../src/components/Section';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

function renderSection() {
  renderWithTheme(
    <Section title="Stats" action={<Text>MORE</Text>} testID="section">
      <Text>Body</Text>
    </Section>,
  );

  return { section: screen.getByTestId('section'), title: screen.getByRole('header') };
}

describe('Section', () => {
  describe('GIVEN a Section with a title, an action and a child', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the title is a heading above the content', () => {
        const { colors, typography } = captureTheme();

        const { section, title } = renderSection();

        expect(section).toHaveTextContent('StatsMOREBody');
        expect(title).toHaveTextContent('Stats');
        expect(title).toHaveStyle({ ...typeface(typography.h3), color: colors.textPrimary });
      });

      it('THEN the action stands at the other end of the line of the title', () => {
        const { headerMarginBottom } = captureTheme().components.section;

        const { title } = renderSection();

        expect(title.nextElementSibling).toHaveTextContent('MORE');
        expect(title.parentElement).toHaveStyle({
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: px(headerMarginBottom),
        });
      });

      it('THEN a long title wraps instead of pushing the action off the screen', () => {
        const { title } = renderSection();

        expect(title).toHaveStyle({ flexShrink: 1 });
      });
    });
  });
});
