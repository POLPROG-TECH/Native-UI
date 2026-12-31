import { screen } from '@testing-library/react';
import { Avatar, type AvatarProps } from '../../src/components/Avatar';
import { AVATAR_SIZE } from '../../src/components/avatar/types';
import type { NativeUIConfig } from '../../src/theme/types';
import { getContrastText } from '../../src/tokens/colorUtils';
import { captureTheme, css, px, renderWithTheme } from '../test-utils';

const TINTED_INK: NativeUIConfig = { colorMode: 'dark', preset: 'midnight' };

function renderInitials(props: AvatarProps = {}, config?: NativeUIConfig) {
  renderWithTheme(<Avatar initials="AB" testID="avatar" {...props} />, { config });

  return { circle: screen.getByTestId('avatar'), initials: screen.getByText('AB') };
}

describe('Avatar', () => {
  describe('GIVEN an Avatar without a photo', () => {
    describe('WHEN the avatar renders', () => {
      it.each([
        { props: { initials: 'dk', name: 'Zakk Wylde' }, shown: 'DK' },
        { props: { name: 'Zakk Wylde' }, shown: 'ZW' },
        { props: { name: 'John Ronald Reuel Tolkien' }, shown: 'JR' },
        { props: {}, shown: '?' },
      ])('THEN "$shown" stands for $props', ({ props, shown }) => {
        renderWithTheme(<Avatar {...props} />);

        expect(screen.getByText(shown)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN each Avatar size', () => {
    describe('WHEN the avatar renders', () => {
      it.each(Object.values(AVATAR_SIZE))(
        'THEN it is a circle with letters of the sizes of the tokens (%s)',
        (size) => {
          const tokens = captureTheme().components.avatar[size];

          const { circle, initials } = renderInitials({ size });

          expect(circle).toHaveStyle({
            width: px(tokens.size),
            height: px(tokens.size),
            borderRadius: px(tokens.size / 2),
          });
          expect(initials).toHaveStyle(css({ fontSize: px(tokens.fontSize) }));
        },
      );
    });

    describe('WHEN the size is left out', () => {
      it('THEN it has the medium size', () => {
        const { md } = captureTheme().components.avatar;

        expect(renderInitials().circle).toHaveStyle({ width: px(md.size) });
      });
    });
  });

  describe('GIVEN the fill behind the initials', () => {
    describe('WHEN no color is set', () => {
      it('THEN it is the accent color with the ink that belongs to it', () => {
        const { onPrimary, primary } = captureTheme(TINTED_INK).colors;

        const { circle, initials } = renderInitials({}, TINTED_INK);

        expect(circle).toHaveStyle({ backgroundColor: primary });
        expect(initials).toHaveStyle({ color: onPrimary });
      });
    });

    describe('WHEN the app sets a color', () => {
      it.each(['#FFFFFF', '#101010'])('THEN the letters contrast with it (%s)', (color) => {
        const { circle, initials } = renderInitials({ color });

        expect(circle).toHaveStyle({ backgroundColor: color });
        expect(initials).toHaveStyle({ color: getContrastText(color) });
      });
    });
  });

  describe('GIVEN an Avatar with a remote image source', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the photo takes the place of the initials and has a name', () => {
        renderWithTheme(<Avatar source={{ uri: 'https://example.com/a.png' }} initials="AB" />);

        expect(screen.getByRole('img', { name: 'Avatar' })).toHaveAttribute(
          'src',
          'https://example.com/a.png',
        );
        expect(screen.queryByText('AB')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an Avatar with both initials and an explicit accessibility label', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the provided accessibility label takes precedence', () => {
        const { circle } = renderInitials({ accessibilityLabel: 'User avatar' });

        expect(circle).toHaveAttribute('aria-label', 'User avatar');
      });
    });
  });
});
