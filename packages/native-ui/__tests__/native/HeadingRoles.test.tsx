import { HeaderBar } from '../../src/components/HeaderBar';
import { Section } from '../../src/components/Section';
import { Heading } from '../../src/primitives/Heading';
import { SectionLabel } from '../../src/primitives/SectionLabel';
import { Text } from '../../src/primitives/Text';
import { renderWithTheme, screen } from './test-utils';

describe('Heading roles (real React Native renderer)', () => {
  describe('GIVEN the components that title a part of the screen', () => {
    describe('WHEN a screen reader moves by headings', () => {
      it('THEN each of them is found by its text', async () => {
        await renderWithTheme(
          <>
            <Heading level={1}>Settings</Heading>
            <SectionLabel>Account</SectionLabel>
            <HeaderBar title="Home" />
            <Section title="Recent orders">
              <Text>Order 1</Text>
            </Section>
          </>,
        );

        const names = ['Settings', 'Account', 'Home', 'Recent orders'];
        names.forEach((name) => {
          expect(screen.getByRole('header', { name })).toBeOnTheScreen();
        });
      });
    });
  });
});
