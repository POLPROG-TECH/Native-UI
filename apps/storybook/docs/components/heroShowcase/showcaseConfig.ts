import {
  THEME_PRESETS,
  type NativeUIConfig,
  type ThemePreset,
  type TypographyDensity,
} from '@polprog/native-ui';
import { DOCS_GROUP, type DocsGroup } from '../../../shared/docsGroup';
import { SCHEME, type Scheme } from '../../../shared/scheme';

export interface ShowcaseScene {
  preset: ThemePreset;
  colorMode: Scheme;
  highContrast?: boolean;
}

export interface ShowcaseMotion {
  sceneDurationMs: number;
}

export interface InspectableComponent {
  name: string;
  props: string;
  group: DocsGroup;
}

export const SHOWCASE_SCENES = [
  { preset: 'default', colorMode: SCHEME.light },
  { preset: 'midnight', colorMode: SCHEME.dark },
  { preset: 'ocean', colorMode: SCHEME.light },
  { preset: 'forest', colorMode: SCHEME.dark },
  { preset: 'sunset', colorMode: SCHEME.light },
  { preset: 'rose', colorMode: SCHEME.dark },
] as const satisfies ReadonlyArray<ShowcaseScene>;

export const SHOWCASE_ACCENTS: ReadonlyArray<ThemePreset> = SHOWCASE_SCENES.map(
  (scene) => scene.preset,
);

/**
 * The demo is laid out at this width and scaled down to the drawn device, which
 * keeps the proportions of a real phone.
 */
export const SHOWCASE_LOGICAL_WIDTH = 360;

export const SHOWCASE_TYPOGRAPHY: TypographyDensity = 'compact';

export const SHOWCASE_MOTION: ShowcaseMotion = {
  sceneDurationMs: 4200,
};

export const SHOWCASE_COMPONENTS = {
  header: { name: 'HeaderBar', props: 'title right={<Avatar />}', group: DOCS_GROUP.components },
  greeting: {
    name: 'Text',
    props: 'variant="caption" color="textSecondary"',
    group: DOCS_GROUP.primitives,
  },
  title: { name: 'Heading', props: 'level={3}', group: DOCS_GROUP.primitives },
  avatar: { name: 'Avatar', props: 'initials size="sm"', group: DOCS_GROUP.components },
  card: { name: 'Card', props: 'size="compact"', group: DOCS_GROUP.components },
  budget: {
    name: 'StatTile',
    props: 'align="left" size="lg" mono={false}',
    group: DOCS_GROUP.components,
  },
  stat: { name: 'StatTile', props: 'align="left" size="sm"', group: DOCS_GROUP.components },
  badge: { name: 'Badge', props: 'label variant="primary"', group: DOCS_GROUP.components },
  progress: { name: 'ProgressBar', props: 'value={spent / total}', group: DOCS_GROUP.components },
  divider: { name: 'Divider', props: '', group: DOCS_GROUP.primitives },
  split: {
    name: 'Box',
    props: 'flex={share} style={{ backgroundColor: colors.chart[i] }}',
    group: DOCS_GROUP.primitives,
  },
  legend: { name: 'Text', props: 'variant="labelSmall"', group: DOCS_GROUP.primitives },
  sectionTitle: { name: 'ListHeader', props: 'title size="sm"', group: DOCS_GROUP.components },
  expense: {
    name: 'ListItem',
    props: 'title subtitle value onPress',
    group: DOCS_GROUP.components,
  },
  cta: { name: 'Button', props: 'loading glow', group: DOCS_GROUP.components },
  secondary: { name: 'Button', props: 'variant="secondary"', group: DOCS_GROUP.components },
  link: { name: 'Button', props: 'variant="ghost" size="sm"', group: DOCS_GROUP.components },
  search: { name: 'SearchBar', props: 'value onChangeText', group: DOCS_GROUP.components },
  filter: { name: 'Chip', props: 'selected onPress', group: DOCS_GROUP.components },
  empty: { name: 'EmptyState', props: 'title message size="sm"', group: DOCS_GROUP.components },
  section: { name: 'ListSection', props: 'title grouped', group: DOCS_GROUP.components },
  toggle: { name: 'ListSwitchItem', props: 'value onValueChange', group: DOCS_GROUP.components },
  tabs: { name: 'BottomTabBar', props: 'items activeKey onSelect', group: DOCS_GROUP.components },
} as const satisfies Record<string, InspectableComponent>;

export type ShowcaseSlot = keyof typeof SHOWCASE_COMPONENTS;

export function presetAccent(preset: ThemePreset): string | undefined {
  return THEME_PRESETS.find((config) => config.id === preset)?.accent;
}

export function docsHref(title: string): string {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return `/?path=/docs/${id}--docs`;
}

export function componentDocsHref(component: InspectableComponent): string {
  return docsHref(`${component.group}/${component.name}`);
}

export const PROVIDER_DOCS_TITLE = 'Getting Started';

export function sceneName(scene: ShowcaseScene): string {
  return `${scene.preset} · ${scene.colorMode}`;
}

export function sameScene(a: ShowcaseScene, b: ShowcaseScene): boolean {
  return (
    a.preset === b.preset &&
    a.colorMode === b.colorMode &&
    Boolean(a.highContrast) === Boolean(b.highContrast)
  );
}

export function sceneConfig(scene: ShowcaseScene): NativeUIConfig {
  return {
    preset: scene.preset,
    colorMode: scene.colorMode,
    highContrast: scene.highContrast ?? false,
    typography: SHOWCASE_TYPOGRAPHY,
  };
}
