import { Text } from 'react-native';
import { BottomSheet } from '../../src/components/BottomSheet';
import { fireEvent, renderWithTheme, screen } from './test-utils';

describe('BottomSheet (real React Native renderer)', () => {
  describe('GIVEN a visible sheet whose backdrop VoiceOver cannot focus', () => {
    describe('WHEN the two-finger escape gesture is performed on the sheet', () => {
      it('THEN the sheet asks to close', async () => {
        const onClose = jest.fn();
        await renderWithTheme(
          <BottomSheet visible onClose={onClose} testID="sheet">
            <Text>Body</Text>
          </BottomSheet>,
        );

        await fireEvent(screen.getByTestId('sheet'), 'accessibilityEscape');

        expect(onClose).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a visible sheet', () => {
    describe('WHEN the sheet container is inspected', () => {
      it('THEN screen readers are confined to it', async () => {
        await renderWithTheme(
          <BottomSheet visible onClose={jest.fn()} testID="sheet">
            <Text>Body</Text>
          </BottomSheet>,
        );

        const sheet = screen.getByTestId('sheet');

        expect(sheet).toHaveProp('accessibilityViewIsModal', true);
        expect(screen.getByText('Body')).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a sheet body longer than the sheet may be', () => {
    describe('WHEN the parts share the height', () => {
      it('THEN the body gives way, so the footer stays reachable', async () => {
        await renderWithTheme(
          <BottomSheet visible onClose={() => {}}>
            <BottomSheet.Body testID="body">
              <Text>Terms</Text>
            </BottomSheet.Body>
          </BottomSheet>,
        );

        expect(screen.getByTestId('body')).toHaveStyle({ flexShrink: 1 });
      });
    });
  });
});
