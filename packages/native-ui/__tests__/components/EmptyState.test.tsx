import { screen } from '@testing-library/react';
import { Platform, Text } from 'react-native';
import { EmptyState, type EmptyStateProps } from '../../src/components/EmptyState';
import { captureTheme, px, renderWithTheme, typeface } from '../test-utils';

function renderEmptyState(props: Partial<EmptyStateProps> = {}) {
  renderWithTheme(<EmptyState title="No mail" testID="empty" {...props} />);

  return screen.getByTestId('empty');
}

describe('EmptyState', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN an EmptyState with an icon, a message and an action', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN they stand above and below the title', () => {
        const container = renderEmptyState({
          icon: '📭',
          message: 'You are all caught up!',
          action: <Text>Refresh</Text>,
        });

        expect(container).toHaveTextContent('📭No mailYou are all caught up!Refresh');
      });

      it('THEN the title is a heading and the message is quieter', () => {
        const { colors, components, typography } = captureTheme();
        const preset = components.emptyState[components.emptyState.defaultSize];

        renderEmptyState({ message: 'You are all caught up!' });

        const title = screen.getByRole('header');
        expect(title).toHaveTextContent('No mail');
        expect(title).toHaveStyle({
          ...typeface(typography[preset.titleVariant]),
          color: colors.textPrimary,
        });
        expect(screen.getByText('You are all caught up!')).toHaveStyle({
          ...typeface(typography[preset.messageVariant]),
          color: colors.textSecondary,
          marginTop: px(preset.messageMarginTop),
        });
      });

      it('THEN screen readers skip the icon, whatever it is made of', () => {
        renderEmptyState({ icon: <Text>ICON</Text> });

        expect(screen.getByText('ICON').parentElement).toHaveAttribute('aria-hidden', 'true');
      });
    });
  });

  describe('GIVEN an EmptyState with just a title', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN it keeps no space for the other parts', () => {
        const container = renderEmptyState();

        expect(container.children).toHaveLength(1);
        expect(container.firstChild).toBe(screen.getByRole('header'));
      });
    });
  });

  describe('GIVEN an EmptyState in a browser', () => {
    describe('WHEN the landmarks of the page are listed', () => {
      it('THEN it does not add one without a name', () => {
        jest.replaceProperty(Platform, 'OS', 'web');

        expect(renderEmptyState()).not.toHaveAttribute('role');
      });
    });
  });
});
