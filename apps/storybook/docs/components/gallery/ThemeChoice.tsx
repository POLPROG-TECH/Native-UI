import { UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import type { ThemeVariantName } from '@polprog/native-ui';
import { GLOBAL_KEY, VARIANT_NAME } from '../../../.storybook/globals/definitions';
import { readGlobal } from '../../../.storybook/globals/read';
import { useDocsGlobal } from '../../../shared/docsGlobals';
import { ChoiceField } from '../controls/ChoiceField';
import { useGalleryCopy } from './galleryCopy';

/** Changes the theme of the whole Storybook, so the stories open in it as well. */
function chooseTheme(variant: ThemeVariantName) {
  addons.getChannel().emit(UPDATE_GLOBALS, { globals: { [GLOBAL_KEY.variant]: variant } });
}

export function ThemeChoice() {
  const copy = useGalleryCopy();
  const variant = useDocsGlobal((globals) => readGlobal(globals, GLOBAL_KEY.variant));

  return (
    <ChoiceField label={copy.theme} options={VARIANT_NAME} value={variant} onChange={chooseTheme} />
  );
}
