import {
  bloomColorPalette,
  defaultColorPalette,
  lumenColorPalette,
  resolveColorScheme,
  type ColorPalette,
} from '@polprog/native-ui';
import { ScrollableTable } from '../../../shared/ScrollableTable';
import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';

interface PresetTableCopy {
  preset: string;
  light: string;
  dark: string;
  darkBackground: string;
}

const COPY: Record<DocsLanguage, PresetTableCopy> = {
  en: {
    preset: 'Preset',
    light: 'Light accent',
    dark: 'Dark accent',
    darkBackground: 'Dark background',
  },
  pl: {
    preset: 'Preset',
    light: 'Akcent jasny',
    dark: 'Akcent ciemny',
    darkBackground: 'Ciemne tło',
  },
};

const PALETTES = {
  aurora: defaultColorPalette,
  bloom: bloomColorPalette,
  lumen: lumenColorPalette,
} as const;

function schemeOf(palette: ColorPalette, preset: string, isDark: boolean) {
  return resolveColorScheme(
    { isDark, preset, fontColor: 'default', highContrast: false, customAccent: null },
    palette,
  );
}

function HexValue({ value }: { value: string }) {
  return (
    <>
      <span
        aria-hidden
        style={{
          display: 'inline-block',
          width: 12,
          height: 12,
          marginRight: 8,
          borderRadius: 3,
          border: '1px solid rgba(127, 127, 127, 0.4)',
          background: value,
          verticalAlign: 'middle',
        }}
      />
      <code>{value.toUpperCase()}</code>
    </>
  );
}

export function PresetTable({ variant }: { variant: keyof typeof PALETTES }) {
  const text = useLocalized(COPY);
  const palette = PALETTES[variant];

  return (
    <ScrollableTable>
      <thead>
        <tr>
          <th>{text.preset}</th>
          <th>{text.light}</th>
          <th>{text.dark}</th>
          <th>{text.darkBackground}</th>
        </tr>
      </thead>
      <tbody>
        {palette.presets.map(({ id }) => {
          const light = schemeOf(palette, id, false);
          const dark = schemeOf(palette, id, true);

          return (
            <tr key={id}>
              <td>
                <code>{id}</code>
              </td>
              <td>
                <HexValue value={light.primary} />
              </td>
              <td>
                <HexValue value={dark.primary} />
              </td>
              <td>
                <HexValue value={dark.background} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </ScrollableTable>
  );
}
