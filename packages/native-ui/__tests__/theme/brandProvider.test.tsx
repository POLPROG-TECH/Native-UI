import { useEffect } from 'react';
import { Button } from '../../src/components/Button';
import { ProgressBar } from '../../src/components/ProgressBar';
import { Switch } from '../../src/components/Switch';
import { brandTheme, NativeUIProvider, useTheme } from '../../src/theme';
import type { NativeUIConfig, Theme } from '../../src/theme/types';
import { contrastRatio } from '../../src/tokens/colorUtils';
import { captureTheme, render, renderWithTheme, screen } from '../test-utils';

const YELLOW = '#FACC15';

const MODES = [
  { mode: 'light', isDark: false },
  { mode: 'dark', isDark: true },
] as const satisfies ReadonlyArray<{ mode: NativeUIConfig['colorMode']; isDark: boolean }>;

describe.each(MODES)('GIVEN a provider with a brand theme in $mode mode', ({ mode, isDark }) => {
  const config: NativeUIConfig = { ...brandTheme(YELLOW), colorMode: mode };

  describe('WHEN components are rendered', () => {
    it('THEN the button fills with the brand under a readable label', () => {
      const { onPrimary } = captureTheme(config).colors;

      renderWithTheme(<Button title="Pay" onPress={jest.fn()} testID="pay" />, { config });

      expect(screen.getByTestId('pay')).toHaveStyle({ backgroundColor: YELLOW });
      expect(screen.getByText('Pay')).toHaveStyle({ color: onPrimary });
      expect(contrastRatio(onPrimary, YELLOW)).toBeGreaterThanOrEqual(4.5);
    });

    it('THEN a filled track uses the shade that is seen without a label', () => {
      const { primaryControl, surface } = captureTheme(config).colors;

      renderWithTheme(<ProgressBar value={0.5} testID="bar" />, { config });

      expect(screen.getByTestId('bar-fill')).toHaveStyle({ backgroundColor: primaryControl });
      expect(contrastRatio(primaryControl, surface)).toBeGreaterThanOrEqual(3);
    });

    it('THEN a switch keeps its role and name', () => {
      renderWithTheme(<Switch value onValueChange={jest.fn()} label="Alerts" />, { config });

      expect(screen.getByRole('switch', { name: 'Alerts' })).toBeInTheDocument();
    });
  });

  describe('WHEN the theme is read', () => {
    it('THEN it is the scheme of that mode', () => {
      expect(captureTheme(config).isDark).toBe(isDark);
    });
  });
});

describe('GIVEN a brand theme made while rendering', () => {
  describe('WHEN the app renders again', () => {
    it('THEN the components see the same theme object', () => {
      const seen: Theme[] = [];

      function Reader() {
        const theme = useTheme();

        useEffect(() => {
          seen.push(theme);
        });

        return null;
      }

      const app = () => (
        <NativeUIProvider config={{ ...brandTheme('#7C3AED'), colorMode: 'light' }}>
          <Reader />
        </NativeUIProvider>
      );
      const { rerender } = render(app());

      rerender(app());

      expect(seen).toHaveLength(2);
      expect(seen[1]).toBe(seen[0]);
    });
  });
});

describe('GIVEN a brand theme next to a custom accent', () => {
  describe('WHEN the accent is replaced', () => {
    it('THEN every shade of the accent follows it', () => {
      const { primary, primaryControl } = captureTheme({
        ...brandTheme(YELLOW),
        colorMode: 'light',
        customAccent: '#0F766E',
      }).colors;

      expect(primary).toBe('#0F766E');
      expect(primaryControl).toBe('#0F766E');
    });
  });
});

describe('GIVEN a built-in theme', () => {
  describe('WHEN its colors are resolved', () => {
    it.each(['default', 'bloom', 'lumen'] as const)(
      'THEN controls keep the accent of %s',
      (theme) => {
        const { primary, primaryControl } = captureTheme({ theme, colorMode: 'light' }).colors;

        expect(primaryControl).toBe(primary);
      },
    );
  });
});
