import addonLinks from '@storybook/addon-links';
import addonDocs from '@storybook/addon-docs';
import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/react-vite';
import { ComponentDocsPage } from './docs/ComponentDocsPage';
import { ExampleCanvas } from './docs/ExampleCanvas';
import { ScrollableTable } from '../shared/ScrollableTable';
import { previewGlobalTypes, previewInitialGlobals } from './globals/read';
import { THEME_MATRIX } from './globals/themeMatrix';
import { A11Y_PARAMETERS } from './preview/a11y';
import { keepOverrideStyleLast } from './preview/docsOverflowFix';
import { SchemeDocsContainer, startDocsGlobalsSync } from './preview/docsScheme';
import { previewLoaders } from './preview/loaders';
import { VIEWPORTS } from './preview/viewports';
import { withNativeUI } from './preview/withNativeUI';
import './docs/docsTheme.css';
import './docs/guidePage.css';
import './preview/preview.css';

/* Storybook reads `components` but leaves it out of the type. */
const DOCS_BLOCKS = { components: { Canvas: ExampleCanvas, table: ScrollableTable } };

keepOverrideStyleLast();
const stopDocsGlobalsSync = startDocsGlobalsSync();

import.meta.hot?.dispose(stopDocsGlobalsSync);

export default definePreview({
  loaders: previewLoaders,
  decorators: [withNativeUI],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /date$/i,
      },
      sort: 'requiredFirst',
    },
    docs: {
      container: SchemeDocsContainer,
      page: ComponentDocsPage,
      ...DOCS_BLOCKS,
      story: { inline: true },
      source: { type: 'dynamic', excludeDecorators: true },
      canvas: { sourceState: 'hidden' },
    },
    layout: 'padded',
    backgrounds: { disable: true },
    a11y: A11Y_PARAMETERS,
    /* Each mode is a paid snapshot, so a story can narrow it with its own `chromatic.modes`. */
    chromatic: {
      modes: Object.fromEntries(THEME_MATRIX.map((run) => [run.mode, run.globals])),
    },
    viewport: { options: VIEWPORTS },
    options: {
      /* Must stay inline: Storybook reads storySort statically from this file. */
      storySort: {
        method: 'alphabetical',
        order: [
          'Introduction',
          'Getting Started',
          'Guides',
          ['Theming', 'Accessibility', 'Migration'],
          'Project',
          ['Dashboard', 'Changelog', 'Upgrading to 2.0'],
          'Tokens',
          [
            'Search',
            'Colors',
            'SemanticTokens',
            'Typography',
            'Spacing & Radii',
            'Spacing',
            'Radius & Elevation',
          ],
          'Primitives',
          'Components',
          'Modules',
          'Patterns',
          [
            'AppShell',
            'Forms',
            'Network · Forms',
            'Lists & Data',
            'Settings',
            'Dialogs & Sheets',
            'Loading States',
            'Network · Loading States',
            'Theme variants',
            'Long Texts',
            'Platform Aware',
            'Web Compatibility',
          ],
          'Product Examples',
          ['Overview', 'Expenses', 'Profile', 'Settings', 'Verification'],
        ],
      },
    },
  },

  globalTypes: previewGlobalTypes(),
  initialGlobals: previewInitialGlobals(),

  tags: ['autodocs'],

  addons: [addonA11y(), addonDocs(), addonLinks()],
});
