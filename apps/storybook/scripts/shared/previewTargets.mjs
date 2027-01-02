/**
 * Picks the story that represents each component and primitive in a preview
 * picture, and names the file the way the marketing site names its component
 * pages (`BottomSheet` becomes `bottom-sheet`).
 */

/* Components stand in a folder of their group, primitives do not. */
const CATALOG_TITLE = /^(?:Components\/[\w ]+|Primitives)\/(\w+)$/;
const STORY_TYPE = 'story';

/**
 * Stories that show more than the first one of their file, which is usually a
 * playground with a single instance in its default state.
 */
const PREFERRED_STORY = {
  Avatar: 'all-sizes',
  Badge: 'variants',
  PaginationDots: 'progress-states',
  ProgressBar: 'values',
  SectionLabel: 'within-settings-group',
  Skeleton: 'card-skeleton',
  Spinner: 'sizes',
  SystemIcon: 'gallery',
  Tooltip: 'placements',
};

/** Overlays whose story only shows them after its trigger button is pressed. */
const OPENED_BY_TRIGGER = new Set([
  'ActionSheet',
  'BottomSheet',
  'Menu',
  'Modal',
  'Popover',
  'Toast',
]);

export function previewSlug(name) {
  return name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, '-').toLowerCase();
}

function preferredStoryId(name, stories) {
  const wanted = PREFERRED_STORY[name];
  const match = stories.find((story) => story.id.endsWith(`--${wanted}`));

  return (match ?? stories[0]).id;
}

/**
 * One `{ name, slug, storyId, opensOnPress }` per catalog title in `index.json` entries, in
 * the order Storybook lists them. Titles with spaces are documentation pages,
 * not components, and are skipped.
 */
export function previewTargets(entries) {
  const storiesByName = new Map();

  for (const entry of Object.values(entries)) {
    const match = entry.type === STORY_TYPE ? CATALOG_TITLE.exec(entry.title) : null;

    if (match === null) {
      continue;
    }

    storiesByName.set(match[1], [...(storiesByName.get(match[1]) ?? []), entry]);
  }

  return [...storiesByName].map(([name, stories]) => ({
    name,
    slug: previewSlug(name),
    storyId: preferredStoryId(name, stories),
    opensOnPress: OPENED_BY_TRIGGER.has(name),
  }));
}
