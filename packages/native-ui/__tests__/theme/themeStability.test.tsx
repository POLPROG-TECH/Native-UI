import { render } from '@testing-library/react';
import { NativeUIProvider, useTheme } from '../../src/theme';
import type { NativeUIConfig, Theme } from '../../src/theme/types';
import { defined } from '../test-utils';

const inlineConfig = (overrides: NativeUIConfig = {}): NativeUIConfig => ({
  colorMode: 'light',
  spacing: { md: 18 },
  borderRadius: { md: 6 },
  fontFamilies: { bold: 'Custom-Bold' },
  components: { button: { gap: 4 } },
  semanticTokens: { spacing: { cardPadding: 'xl' } },
  labels: { close: 'Dismiss', stepOf },
  ...overrides,
});

const stepOf = (current: number, total: number) => `${current} / ${total}`;

function themesFor(configs: NativeUIConfig[]): Theme[] {
  const themes: Theme[] = [];

  function Reader() {
    themes.push(useTheme());

    return null;
  }

  const [first, ...others] = configs.map((config, index) => (
    <NativeUIProvider key="app" config={config}>
      <Reader key={index} />
    </NativeUIProvider>
  ));
  const { rerender } = render(defined(first));
  others.forEach((ui) => rerender(ui));

  return themes;
}

describe('Theme stability', () => {
  describe('GIVEN a config written inline in the root component', () => {
    describe('WHEN the root renders again with equal values', () => {
      it('THEN the theme object stays the same, so nothing below renders because of it', () => {
        const [first, second] = themesFor([inlineConfig(), inlineConfig()]);

        expect(second).toBe(first);
      });
    });

    describe('WHEN one override changes', () => {
      it.each<[string, NativeUIConfig, (theme: Theme) => unknown, unknown]>([
        ['spacing', { spacing: { md: 24 } }, (theme) => theme.spacing.md, 24],
        [
          'fontFamilies',
          { fontFamilies: { bold: 'Other' } },
          (theme) => theme.fontFamilies.bold,
          'Other',
        ],
        [
          'labels',
          { labels: { close: 'Close it', stepOf } },
          (theme) => theme.labels.close,
          'Close it',
        ],
      ])('THEN the theme of that render already has it (%s)', (_name, change, read, expected) => {
        const themes = themesFor([inlineConfig(), inlineConfig(change)]);

        expect(themes.map(read).pop()).toBe(expected);
      });
    });

    describe('WHEN a label is added beside an unchanged one', () => {
      it('THEN the new label is used at once', () => {
        const themes = themesFor([
          inlineConfig({ labels: { close: 'Dismiss' } }),
          inlineConfig({ labels: { close: 'Dismiss', cancel: 'Never mind' } }),
        ]);

        expect(themes.map(({ labels }) => labels.cancel)).toEqual(['Cancel', 'Never mind']);
      });
    });

    describe('WHEN an override is taken away and comes back', () => {
      it('THEN the default applies in between', () => {
        const values = themesFor([
          inlineConfig(),
          inlineConfig({ labels: undefined, spacing: undefined }),
          inlineConfig(),
        ]).map(({ labels, spacing }) => [labels.close, spacing.md]);

        expect(values).toEqual([
          ['Dismiss', 18],
          ['Close', 16],
          ['Dismiss', 18],
        ]);
      });
    });
  });
});
