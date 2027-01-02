import type { CatalogName } from '../../../shared/componentCatalog';
import type { LocalizedGuide } from './guideTypes';
import { ACTIONS_GUIDES } from './groups/actions';
import { TEXT_FIELDS_GUIDES } from './groups/textFields';
import { SELECTION_GUIDES } from './groups/selection';
import { NAVIGATION_GUIDES } from './groups/navigation';
import { OVERLAYS_GUIDES } from './groups/overlays';
import { LISTS_GUIDES } from './groups/lists';
import { FEEDBACK_GUIDES } from './groups/feedback';
import { DISPLAY_GUIDES } from './groups/display';
import { LAYOUT_GUIDES } from './groups/layout';
import { PRIMITIVES_GUIDES } from './groups/primitives';

/** What each component is for and how to use it. A component without a guide does not compile. */
export const COMPONENT_GUIDES: Record<CatalogName, LocalizedGuide> = {
  ...ACTIONS_GUIDES,
  ...TEXT_FIELDS_GUIDES,
  ...SELECTION_GUIDES,
  ...NAVIGATION_GUIDES,
  ...OVERLAYS_GUIDES,
  ...LISTS_GUIDES,
  ...FEEDBACK_GUIDES,
  ...DISPLAY_GUIDES,
  ...LAYOUT_GUIDES,
  ...PRIMITIVES_GUIDES,
};
