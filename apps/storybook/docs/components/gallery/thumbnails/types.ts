import type { ComponentType } from 'react';
import type { CATALOG, CatalogGroup } from '../../../../shared/componentCatalog';

/** A miniature for every component of a group. One that is missing does not compile. */
export type ThumbnailsOf<Group extends CatalogGroup> = Record<
  (typeof CATALOG)[Group][number],
  ComponentType
>;

/** Miniatures show their state by themselves, so what a person would do is ignored. */
export const ignore = () => undefined;
