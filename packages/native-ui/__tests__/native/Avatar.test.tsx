import { Avatar } from '../../src/components/Avatar';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const PHOTO = { uri: 'https://example.com/anna.png' };

describe('Avatar (real React Native renderer)', () => {
  describe('GIVEN an avatar with its own accessible name', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN the photo is an image element with that name', async () => {
        await renderWithTheme(<Avatar source={PHOTO} accessibilityLabel="Anna Nowak" />);

        expect(screen.getByRole('image', { name: 'Anna Nowak' })).toBeOnTheScreen();
      });

      it('THEN the initials are one element with that name', async () => {
        await renderWithTheme(<Avatar name="Anna Nowak" accessibilityLabel="Anna Nowak" />);

        expect(screen.getByLabelText('Anna Nowak')).toHaveProp('accessible', true);
      });
    });
  });

  describe('GIVEN a photo that cannot be loaded', () => {
    describe('WHEN the image reports the error', () => {
      it('THEN the initials take its place', async () => {
        await renderWithTheme(<Avatar source={PHOTO} name="Anna Nowak" />);
        const photo = screen.getByLabelText('Avatar');

        await fireEvent(photo, 'error', { nativeEvent: { error: 'not found' } });

        expect(screen.getByText('AN')).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a user without a photo address', () => {
    describe('WHEN the avatar renders', () => {
      it('THEN the initials show instead of an empty circle', async () => {
        await renderWithTheme(<Avatar source={{ uri: '' }} name="Anna Nowak" />);

        expect(screen.getByText('AN')).toBeOnTheScreen();
      });
    });
  });
});
