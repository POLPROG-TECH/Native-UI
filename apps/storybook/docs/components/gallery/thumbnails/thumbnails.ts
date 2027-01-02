import type { ComponentType } from 'react';
import type { CatalogName } from '../../../../shared/componentCatalog';
import { ACTIONS_THUMBNAILS } from './actions';
import { DISPLAY_THUMBNAILS } from './display';
import { FEEDBACK_THUMBNAILS } from './feedback';
import { LAYOUT_THUMBNAILS } from './layout';
import { LISTS_THUMBNAILS } from './lists';
import { NAVIGATION_THUMBNAILS } from './navigation';
import { OVERLAYS_THUMBNAILS } from './overlays';
import { PRIMITIVES_THUMBNAILS } from './primitives';
import { SELECTION_THUMBNAILS } from './selection';
import { TEXT_FIELDS_THUMBNAILS } from './textFields';

export const THUMBNAILS: Record<CatalogName, ComponentType> = {
  ...ACTIONS_THUMBNAILS,
  ...TEXT_FIELDS_THUMBNAILS,
  ...SELECTION_THUMBNAILS,
  ...NAVIGATION_THUMBNAILS,
  ...OVERLAYS_THUMBNAILS,
  ...LISTS_THUMBNAILS,
  ...FEEDBACK_THUMBNAILS,
  ...DISPLAY_THUMBNAILS,
  ...LAYOUT_THUMBNAILS,
  ...PRIMITIVES_THUMBNAILS,
};
