/* Imports nothing, so the scripts that run in Node can read it too. */

export const CATALOG_GROUP = {
  actions: 'actions',
  textFields: 'textFields',
  selection: 'selection',
  navigation: 'navigation',
  overlays: 'overlays',
  lists: 'lists',
  feedback: 'feedback',
  display: 'display',
  layout: 'layout',
  primitives: 'primitives',
} as const;

export type CatalogGroup = (typeof CATALOG_GROUP)[keyof typeof CATALOG_GROUP];

/** Every component by what it is for, in the order of the gallery. */
export const CATALOG = {
  actions: ['Button', 'IconButton', 'ActionTile'],
  textFields: [
    'Input',
    'TextArea',
    'NumberInput',
    'PinInput',
    'SearchBar',
    'Field',
    'FieldLabel',
    'FieldHint',
    'FieldError',
  ],
  selection: [
    'Select',
    'MultiSelect',
    'DatePickerInput',
    'DateRangePickerInput',
    'Checkbox',
    'Radio',
    'Switch',
    'SegmentedControl',
    'Chip',
    'Slider',
    'Stepper',
  ],
  navigation: ['HeaderBar', 'BottomTabBar', 'Tabs'],
  overlays: ['Modal', 'BottomSheet', 'ActionSheet', 'Menu', 'Popover', 'Tooltip', 'InputPrompt'],
  lists: [
    'ListItem',
    'ListSection',
    'ListHeader',
    'ListSwitchItem',
    'SettingsRow',
    'SwipeableRow',
    'ReorderableList',
    'AnimatedList',
  ],
  feedback: [
    'Toast',
    'Banner',
    'ProgressBar',
    'Spinner',
    'Skeleton',
    'EmptyState',
    'ErrorBoundary',
    'ConfettiOverlay',
  ],
  display: ['Avatar', 'Badge', 'StatTile', 'Countdown'],
  layout: ['Card', 'Section', 'Accordion', 'ScreenContainer', 'KeyboardLiftedFooter'],
  primitives: [
    'Text',
    'Heading',
    'SectionLabel',
    'MarqueeText',
    'Box',
    'Stack',
    'Divider',
    'SystemIcon',
    'PaginationDots',
    'PressableScale',
  ],
} as const satisfies Record<CatalogGroup, ReadonlyArray<string>>;

export type CatalogName = (typeof CATALOG)[CatalogGroup][number];

/** The titles of the stories repeat these folders, because Storybook reads them without running code. */
export const SIDEBAR_FOLDER: Record<CatalogGroup, string> = {
  actions: 'Components/Actions',
  textFields: 'Components/Text fields',
  selection: 'Components/Selection',
  navigation: 'Components/Navigation',
  overlays: 'Components/Overlays',
  lists: 'Components/Lists',
  feedback: 'Components/Feedback',
  display: 'Components/Display',
  layout: 'Components/Layout',
  primitives: 'Primitives',
};

export const CATALOG_GROUPS: ReadonlyArray<CatalogGroup> = Object.values(CATALOG_GROUP);

export const CATALOG_NAMES: ReadonlyArray<CatalogName> = CATALOG_GROUPS.flatMap(
  (group): ReadonlyArray<CatalogName> => CATALOG[group],
);

export function isCatalogName(name: string): name is CatalogName {
  return CATALOG_NAMES.some((known) => known === name);
}

/** The address of a component does not depend on its group, so links survive a new order. */
export function storyIdOf(group: CatalogGroup, name: CatalogName): string {
  const section = SIDEBAR_FOLDER[group].split('/')[0] ?? '';

  return `${section}-${name}`.toLowerCase();
}

export function docsIdOf(group: CatalogGroup, name: CatalogName): string {
  return `${storyIdOf(group, name)}--docs`;
}
