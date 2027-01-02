/**
 * A story laid out with the metrics of a fallback font stays misaligned until
 * the next reload, so the text stays invisible (`font-display: block`) and the
 * story loader waits for `fontsReady`.
 */
import type { ThemeVariantName } from '@polprog/native-ui';

import outfit400 from '@fontsource/outfit/400.css?inline';
import outfit500 from '@fontsource/outfit/500.css?inline';
import outfit600 from '@fontsource/outfit/600.css?inline';
import outfit700 from '@fontsource/outfit/700.css?inline';
import plusJakartaSans400 from '@fontsource/plus-jakarta-sans/400.css?inline';
import plusJakartaSans500 from '@fontsource/plus-jakarta-sans/500.css?inline';
import plusJakartaSans600 from '@fontsource/plus-jakarta-sans/600.css?inline';
import plusJakartaSans700 from '@fontsource/plus-jakarta-sans/700.css?inline';
import spaceGrotesk400 from '@fontsource/space-grotesk/400.css?inline';
import spaceGrotesk500 from '@fontsource/space-grotesk/500.css?inline';
import spaceGrotesk600 from '@fontsource/space-grotesk/600.css?inline';
import spaceGrotesk700 from '@fontsource/space-grotesk/700.css?inline';

const STYLE_SOURCE = 'native-ui-fonts';

const LOAD_TIMEOUT_MS = 3000;

/** A letter of each script: a browser loads the file of a script only for text that needs it. */
const SAMPLE_TEXT = 'Aą';

type FontRules = Record<string, string>;

const FONTS: Record<ThemeVariantName, FontRules> = {
  default: {
    SpaceGrotesk_400Regular: spaceGrotesk400,
    SpaceGrotesk_500Medium: spaceGrotesk500,
    SpaceGrotesk_600SemiBold: spaceGrotesk600,
    SpaceGrotesk_700Bold: spaceGrotesk700,
  },
  bloom: {
    Outfit_400Regular: outfit400,
    Outfit_500Medium: outfit500,
    Outfit_600SemiBold: outfit600,
    Outfit_700Bold: outfit700,
    PlusJakartaSans_400Regular: plusJakartaSans400,
    PlusJakartaSans_500Medium: plusJakartaSans500,
    PlusJakartaSans_600SemiBold: plusJakartaSans600,
    PlusJakartaSans_700Bold: plusJakartaSans700,
  },
  /** Uses the font of the system. */
  lumen: {},
};

function renamedRules([family, rules]: [string, string]): string {
  return rules
    .replace(/font-family:[^;}]+/g, `font-family: '${family}'`)
    .replace(/font-display:[^;}]+/g, 'font-display: block');
}

/** A hot reload leaves the rules of the earlier run behind. */
function addRules(): void {
  const style = document.createElement('style');

  document.head.querySelector(`[data-source="${STYLE_SOURCE}"]`)?.remove();
  style.dataset.source = STYLE_SOURCE;
  style.textContent = Object.values(FONTS)
    .flatMap((fonts) => Object.entries(fonts).map(renamedRules))
    .join('\n');
  document.head.append(style);
}

async function loadFonts(variant: ThemeVariantName): Promise<void> {
  const families = Object.keys(FONTS[variant]);

  await Promise.allSettled(
    families.map((family) => document.fonts.load(`1em '${family}'`, SAMPLE_TEXT)),
  );
}

function timeout(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, LOAD_TIMEOUT_MS);
  });
}

const settled = new Map<ThemeVariantName, Promise<void>>();

/** A variant is waited for once, so a broken network delays only the first story. */
export function fontsReady(variant: ThemeVariantName): Promise<void> {
  const ready = settled.get(variant) ?? Promise.race([loadFonts(variant), timeout()]);

  settled.set(variant, ready);

  return ready;
}

/* The static build can evaluate the modules of the preview in Node. */
if (typeof document !== 'undefined') {
  addRules();
}
