import { defineMain } from '@storybook/react-vite/node';
import { mergeConfig } from 'vite';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { msw } from 'msw/vite';
import remarkGfm from 'remark-gfm';
import { provideExampleSnippets } from './exampleSnippets.ts';
import { componentTokensPlugin } from './componentTokens/componentTokensPlugin.ts';
import { tokenRefsPlugin } from './tokenRefsPlugin.ts';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const libraryRoot = path.resolve(dirname, '../../../packages/native-ui');
const nodeModulesSegment = `${path.sep}node_modules${path.sep}`;

const PRODUCTION = 'PRODUCTION';

const WEB_FIRST_EXTENSIONS = ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'];

export default defineMain({
  stories: [
    '../docs/**/*.mdx',

    '../stories/**/*.stories.@(ts|tsx)',

    /*
     * Relative to this folder: @storybook/addon-vitest joins story globs onto
     * the config dir, which breaks absolute paths.
     */
    '../../../packages/native-ui/stories/**/*.@(stories.tsx|mdx)',
  ],

  addons: [
    '@storybook/addon-a11y',
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
    '@storybook/addon-links',
    '@storybook/addon-vitest',
    '@chromatic-com/storybook',
    {
      name: '@storybook/addon-mcp',
      options: {
        toolsets: { dev: true, docs: true, test: true },
      },
    },
    'storybook-addon-tag-badges',
  ],

  features: {
    componentsManifest: true,
    /* While this is on, `typescript.reactDocgen*` below is not used. */
    experimentalDocgenServer: true,
    sidebarOnboardingChecklist: false,
    menuOnboardingChecklist: false,
  },

  experimental_storyDocsProvider: provideExampleSnippets,

  core: {
    disableWhatsNewNotifications: true,
  },

  staticDirs: [
    { from: '../../../docs/assets', to: '/brand' },
    /* Published as /stats.json, which the marketing site reads. */
    { from: '../generated', to: '/' },
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldExtractValuesFromUnion: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => {
        if (!prop.parent) {
          return true;
        }

        const fileName = prop.parent.fileName;

        if (!fileName.includes(nodeModulesSegment) && !fileName.includes('/node_modules/')) {
          return true;
        }

        return /[\\/]node_modules[\\/]@polprog[\\/]/.test(fileName);
      },
    },
  },

  viteFinal(config, { configType }) {
    return mergeConfig(config, {
      plugins: [
        tokenRefsPlugin(libraryRoot),
        componentTokensPlugin(libraryRoot),
        msw({ mode: 'worker-only' }),
      ],
      resolve: {
        alias: {
          'react-native': 'react-native-web',

          'react-native-safe-area-context': path.resolve(
            dirname,
            'mocks/react-native-safe-area-context.tsx',
          ),

          /* The first match wins, so the module has to come before the package. */
          '@polprog/native-ui/forms': `${libraryRoot}/src/modules/forms`,
          '@polprog/native-ui': `${libraryRoot}/src`,
        },
        /* A second copy of React or of a React context fails with "Invalid hook call". */
        dedupe: ['react', 'react-dom', 'react-native-web', 'scheduler'],
        extensions: WEB_FIRST_EXTENSIONS,
      },
      define: {
        __DEV__: configType !== PRODUCTION,
      },
      optimizeDeps: {
        /* Found late, the last three would make Vite reload the page in the middle of a test run. */
        include: [
          'react-native-web',
          'react-native-reanimated',
          'react-hook-form',
          'zod',
          'storybook/theming',
        ],
        rolldownOptions: {
          resolve: { extensions: WEB_FIRST_EXTENSIONS },
        },
      },
    });
  },
});
