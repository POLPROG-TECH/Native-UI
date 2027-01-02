import { Text } from 'react-native';
import { KeyboardLiftedFooter } from '../../src/components/KeyboardLiftedFooter';
import { renderWithTheme } from './test-utils';

describe('KeyboardLiftedFooter', () => {
  describe('GIVEN a footer with an action', () => {
    describe('WHEN it renders without a keyboard', () => {
      it('THEN the content is shown without any lift', async () => {
        const { getByText, getByTestId } = await renderWithTheme(
          <KeyboardLiftedFooter testID="footer">
            <Text>Save</Text>
          </KeyboardLiftedFooter>,
        );

        expect(getByText('Save')).toBeOnTheScreen();
        expect(getByTestId('footer')).not.toHaveStyle({ elevation: 12 });
      });

      it('THEN Android keeps its own view for it, so a field inside stays focused in the lift', async () => {
        const { getByTestId } = await renderWithTheme(
          <KeyboardLiftedFooter testID="footer">
            <Text>Save</Text>
          </KeyboardLiftedFooter>,
        );

        expect(getByTestId('footer')).toHaveProp('collapsable', false);
      });
    });
  });
});
