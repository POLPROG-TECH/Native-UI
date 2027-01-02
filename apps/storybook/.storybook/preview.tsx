import addonLinks from '@storybook/addon-links';
import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/react-vite';
import { docsDefaults, docsPages } from './docs/docsAddons';
import { previewGlobalTypes, previewInitialGlobals } from './globals/read';
import { SNAPSHOT_MODES } from './globals/themeMatrix';
import { A11Y_PARAMETERS } from './preview/a11y';
import { keepOverrideStyleLast } from './preview/docsOverflowFix';
import { startDocsGlobalsSync } from './preview/docsScheme';
import { previewLoaders } from './preview/loaders';
import { motionAtRest } from './preview/motionAtRest';
import { VIEWPORTS } from './preview/viewports';
import { withNativeUI } from './preview/withNativeUI';
import './docs/docsTheme.css';
import './docs/guidePage.css';
import './preview/preview.css';

keepOverrideStyleLast();
const stopDocsGlobalsSync = startDocsGlobalsSync();

import.meta.hot?.dispose(stopDocsGlobalsSync);

export default definePreview({
  loaders: previewLoaders,
  decorators: [withNativeUI],
  afterEach: motionAtRest,

  parameters: {
    controls: {
      matchers: {
        color: /(?<!render)(background|color)$/i,
        date: /date$/i,
      },
      sort: 'requiredFirst',
    },
    docs: {
      story: { inline: true },
      source: { type: 'dynamic', excludeDecorators: true },
      canvas: { sourceState: 'hidden' },
    },
    layout: 'padded',
    backgrounds: { disable: true },
    a11y: A11Y_PARAMETERS,
    /* Each mode is a paid snapshot, so a story can narrow it with its own `chromatic.modes`. */
    chromatic: { modes: SNAPSHOT_MODES },
    viewport: { options: VIEWPORTS },
    options: {
      /* Must stay inline: Storybook reads storySort statically from this file. */
      storySort: {
        method: 'alphabetical',
        order: [
          'Introduction',
          'Getting Started',
          'Component gallery',
          'Guides',
          [
            'Theming',
            'Theme editor',
            'Motion',
            'Motion editor',
            'Accessibility',
            'On your phone',
            'Migration',
          ],
          'Project',
          ['Dashboard', 'Changelog', 'Before and after', 'Upgrading to 2.0'],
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
          [
            'Actions',
            'Text fields',
            'Selection',
            'Navigation',
            'Overlays',
            'Lists',
            'Feedback',
            'Display',
            'Layout',
          ],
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
          [
            'Overview',
            'Payment',
            'Chat',
            'Onboarding',
            'Expenses',
            'Profile',
            'Settings',
            'Verification',
          ],
        ],
      },
    },
  },

  globalTypes: previewGlobalTypes(),
  initialGlobals: previewInitialGlobals(),

  tags: ['autodocs'],

  addons: [addonA11y(), docsDefaults, docsPages, addonLinks()],
});
