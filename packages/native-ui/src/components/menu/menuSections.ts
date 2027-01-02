import type { MenuEntry, MenuItem, MenuSection } from './types';

export interface MenuRowEntry {
  item: MenuItem;
  /** Place in the whole menu, counted from 0. */
  index: number;
}

export interface MenuGroup {
  id: string;
  title: string | undefined;
  rows: ReadonlyArray<MenuRowEntry>;
}

function isSection(entry: MenuEntry): entry is MenuSection {
  return 'items' in entry;
}

/** Items outside of a section that follow each other make a section without a title. */
function toSections(entries: ReadonlyArray<MenuEntry>): MenuSection[] {
  const sections: MenuSection[] = [];
  let loose: MenuItem[] = [];

  for (const entry of entries) {
    if (isSection(entry)) {
      sections.push(entry);
      loose = [];
    } else if (loose.length > 0) {
      loose.push(entry);
    } else {
      loose = [entry];
      sections.push({ id: entry.id, items: loose });
    }
  }

  return sections.filter(({ items }) => items.length > 0);
}

export function groupEntries(entries: ReadonlyArray<MenuEntry>): MenuGroup[] {
  let next = 0;

  return toSections(entries).map(({ id, title, items }) => ({
    id,
    title,
    rows: items.map((item) => {
      const index = next;
      next += 1;

      return { item, index };
    }),
  }));
}
