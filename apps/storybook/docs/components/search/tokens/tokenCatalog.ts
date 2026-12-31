import type { Theme } from '@polprog/native-ui';
import { TOKEN_PATH_PREFIX } from '../searchConfig';
import {
  TOKEN_KIND,
  type ColorToken,
  type ScaleToken,
  type TokenEntry,
  type TokenKind,
  type TypographyToken,
} from '../searchTypes';

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

export function tokenPath(kind: TokenKind, key: string): string {
  const prefix = TOKEN_PATH_PREFIX[kind];

  return IDENTIFIER.test(key) ? `${prefix}.${key}` : `${prefix}['${key}']`;
}

/** `chart` is a list of colors rather than one token, so it is left out. */
function colorTokens(light: Theme, dark: Theme): ColorToken[] {
  const darkByKey = new Map<string, unknown>(Object.entries(dark.colors));

  return Object.entries(light.colors).flatMap(([key, lightValue]) => {
    const darkValue = darkByKey.get(key);

    if (typeof lightValue !== 'string' || typeof darkValue !== 'string') {
      return [];
    }

    const token: ColorToken = {
      kind: TOKEN_KIND.color,
      key,
      path: tokenPath(TOKEN_KIND.color, key),
      light: lightValue,
      dark: darkValue,
    };

    return [token];
  });
}

function scaleTokens(kind: ScaleToken['kind'], scale: Record<string, number>): ScaleToken[] {
  return Object.entries(scale).map(([key, value]) => ({
    kind,
    key,
    path: tokenPath(kind, key),
    value,
  }));
}

function typographyTokens(typography: Theme['typography']): TypographyToken[] {
  return Object.entries(typography).map(([key, style]) => ({
    kind: TOKEN_KIND.typography,
    key,
    path: tokenPath(TOKEN_KIND.typography, key),
    fontSize: style.fontSize,
    lineHeight: style.lineHeight,
    fontWeight: style.fontWeight,
  }));
}

export function buildTokenCatalog(light: Theme, dark: Theme): TokenEntry[] {
  return [
    ...colorTokens(light, dark),
    ...scaleTokens(TOKEN_KIND.spacing, light.spacing),
    ...scaleTokens(TOKEN_KIND.radius, light.borderRadius),
    ...typographyTokens(light.typography),
  ];
}

export function tokenValueText(entry: Exclude<TokenEntry, ColorToken>): string {
  if (entry.kind === TOKEN_KIND.typography) {
    return `${entry.fontSize}/${entry.lineHeight} ${entry.fontWeight}`;
  }

  return String(entry.value);
}
