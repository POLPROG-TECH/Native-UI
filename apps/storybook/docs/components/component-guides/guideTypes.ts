import type { CATALOG, CatalogGroup } from '../../../shared/componentCatalog';
import type { DocsLanguage } from '../../../shared/docsGlobals';

export interface ComponentGuide {
  /** One or two sentences for the gallery and the top of the page. */
  summary: string;
  do: ReadonlyArray<string>;
  dont: ReadonlyArray<string>;
}

export type LocalizedGuide = Record<DocsLanguage, ComponentGuide>;

export type GuidesOf<Group extends CatalogGroup> = Record<
  (typeof CATALOG)[Group][number],
  LocalizedGuide
>;
