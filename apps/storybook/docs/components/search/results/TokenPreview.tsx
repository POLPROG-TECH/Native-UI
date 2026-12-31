import type { CSSProperties } from 'react';
import { PREVIEW_LIMITS } from '../searchConfig';
import { useSearchCopy } from '../searchCopy';
import { TOKEN_KIND, type TokenEntry } from '../searchTypes';

type SwatchStyle = CSSProperties & { '--swatch-light': string; '--swatch-dark': string };
type SizeStyle = CSSProperties & { '--preview-size': string };

function px(value: number, limit: number): string {
  return `${Math.min(value, limit)}px`;
}

function previewStyle(entry: TokenEntry): SwatchStyle | SizeStyle {
  if (entry.kind === TOKEN_KIND.color) {
    return { '--swatch-light': entry.light, '--swatch-dark': entry.dark };
  }

  if (entry.kind === TOKEN_KIND.typography) {
    return {
      '--preview-size': px(entry.fontSize, PREVIEW_LIMITS.typeSamplePx),
      fontWeight: entry.fontWeight,
    };
  }

  const limit =
    entry.kind === TOKEN_KIND.spacing ? PREVIEW_LIMITS.spacingBarPx : PREVIEW_LIMITS.radiusPx;

  return { '--preview-size': px(entry.value, limit) };
}

export function TokenPreview({ entry }: { entry: TokenEntry }) {
  const { typeSample } = useSearchCopy();

  return (
    <span
      className={`nui-search-preview nui-search-preview--${entry.kind}`}
      style={previewStyle(entry)}
      aria-hidden="true"
    >
      {entry.kind === TOKEN_KIND.typography ? typeSample : null}
    </span>
  );
}

function monogramOf(name: string): string {
  const capitals = (name.match(/[A-Z0-9]/g) ?? []).slice(0, 2).join('');

  return capitals.length > 0 ? capitals : name.slice(0, 2).toUpperCase();
}

export function ComponentPreview({ name }: { name: string }) {
  return (
    <span className="nui-search-preview nui-search-preview--component" aria-hidden="true">
      {monogramOf(name)}
    </span>
  );
}
