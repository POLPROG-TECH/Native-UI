import type { DocsTypes } from '@storybook/addon-docs';
import * as docsPreview from '@storybook/addon-docs/preview';
import { definePreviewAddon } from 'storybook/internal/csf';

/** What `addonDocs()` adds. The entry it comes from would put every docs block into the main file. */
export const docsDefaults = definePreviewAddon<DocsTypes>(docsPreview);

/** Our pages and blocks, downloaded with the first docs page and not with a story. */
export const docsPages = definePreviewAddon({
  parameters: {
    docs: {
      renderer: async () => (await import('./docsRenderer')).createDocsRenderer(),
    },
  },
});
