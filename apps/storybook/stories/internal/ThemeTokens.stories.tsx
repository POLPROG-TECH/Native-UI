import { expect, within } from 'storybook/test';
import { convert, themes, ThemeProvider } from 'storybook/theming';
import preview from '../../.storybook/preview';
import { ThemeTokens } from '../../docs/components/component-page/tokens/ThemeTokens';
import {
  TOKEN_GROUP_KEYS,
  tokenGroupsOf,
} from '../../docs/components/component-page/tokens/componentTokens';
import {
  overrideExample,
  tokenValueText,
} from '../../docs/components/component-page/tokens/tokenRows';
import { CATALOG_NAMES } from '../../shared/componentCatalog';

const meta = preview.meta({
  title: 'Internal/Theme tokens',
  component: ThemeTokens,
  tags: ['!dev', '!autodocs'],
  /* The code block of Storybook reads the theme of the docs page around it. */
  decorators: [
    (Story) => (
      <ThemeProvider theme={convert(themes.light)}>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: 'padded',
    chromatic: { disableSnapshot: true },
  },
});

/** The ring around a focused element looks the same everywhere, so it is no one's token. */
const SHARED_BY_ALL = 'focusRing';

const keysOf = (name: (typeof CATALOG_NAMES)[number]) => tokenGroupsOf(name).map(({ key }) => key);

export const ShowsValuesOfTheTheme = meta.story({
  args: { name: 'Divider' },
  play: async ({ canvas }) => {
    const row = canvas.getByRole('row', { name: /thickness/ });

    await expect(canvas.getByText('components.divider')).toBeVisible();
    await expect(within(row).getByRole('cell')).toHaveTextContent(/\d/);
    await expect(canvas.getByText('colors.divider')).toBeVisible();
  },
});

export const KeepsALongListClosed = meta.story({
  args: { name: 'Button' },
  play: async ({ canvas, userEvent }) => {
    const summary = canvas.getByText('components.button');
    const token = canvas.getByText('pressScale');

    await expect(token).not.toBeVisible();
    await userEvent.click(summary);
    await expect(token).toBeVisible();
  },
});

export const KnowsWhereTokensComeFrom = meta.story({
  args: { name: 'InputPrompt' },
  play: async () => {
    const documented = new Set(CATALOG_NAMES.flatMap(keysOf));
    const missing = TOKEN_GROUP_KEYS.filter((key) => !documented.has(key));

    await expect(missing).toEqual([SHARED_BY_ALL]);
    await expect(keysOf('InputPrompt')).toEqual(['modal', 'input']);
    await expect(keysOf('Select')[0]).toBe('select');
    await expect(keysOf('Box')).toEqual([]);
  },
});

export const WritesValuesForPeople = meta.story({
  args: { name: 'Text' },
  play: async () => {
    const row = { note: '', value: 160 };
    const sizes = [{ token: 'sm.minHeight', note: '', value: 32 }];

    await expect(tokenValueText({ ...row, token: 'enterDurationMs' })).toBe('160 ms');
    await expect(tokenValueText({ ...row, token: 'gap' })).toBe('160');
    await expect(tokenValueText({ token: 'backgroundColor', note: '', value: undefined })).toBe(
      null,
    );
    await expect(overrideExample('button', sizes)).toContain(
      '{ button: { sm: { minHeight: 32 } } }',
    );
    await expect(overrideExample('button', [])).toBe(null);
  },
});
