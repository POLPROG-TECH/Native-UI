import preview from '../../.storybook/preview';
import { bloomFontFamilies, spaceGroteskFontFamilies, type FontFamilies } from '@polprog/native-ui';
import { expect } from 'storybook/test';

/** One letter from each of the two files a font needs for Polish. */
const LETTERS = 'Aą';

function weightsOf({ regular, medium, semiBold, bold }: Omit<FontFamilies, 'display'>) {
  return [regular, medium, semiBold, bold];
}

const TOKEN_FONTS = [
  spaceGroteskFontFamilies,
  bloomFontFamilies,
  bloomFontFamilies.display ?? bloomFontFamilies,
].flatMap(weightsOf);

/** A missing font shows as a serif font in the stories, which no other check notices. */
const meta = preview.meta({
  title: 'Internal/Fonts',
  tags: ['!dev', '!autodocs'],
  render: () => <p>Font checks run in the play function.</p>,
});

export const TokenFonts = meta.story({
  play: async ({ step }) => {
    for (const family of TOKEN_FONTS) {
      await step(family, async () => {
        const files = await document.fonts.load(`1em '${family}'`, LETTERS);

        await expect(files).toHaveLength(LETTERS.length);
      });
    }
  },
});
