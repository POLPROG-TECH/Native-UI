import type { NativeUIConfig } from '@polprog/native-ui';
import { providerConfigOf } from '../../../.storybook/globals/providerConfig';
import { schemeForGlobals } from '../../../.storybook/schemeSync';
import { useDocsGlobals } from '../../../shared/docsGlobals';
import { useReducedMotion } from '../heroShowcase/useReducedMotion';

/** The Appearance menu for live components on a docs page, so they look like the stories do. */
export function useAppearanceConfig(): NativeUIConfig {
  const globals = useDocsGlobals();
  const prefersLessMotion = useReducedMotion();
  const config = providerConfigOf(globals);

  return {
    ...config,
    colorMode: schemeForGlobals(globals),
    reduceAnimations: prefersLessMotion ? true : config.reduceAnimations,
  };
}
