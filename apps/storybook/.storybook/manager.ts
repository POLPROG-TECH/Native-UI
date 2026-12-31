import { addons, types } from 'storybook/manager-api';
import { defaultConfig, type TagBadgeParameters } from 'storybook-addon-tag-badges/manager-helpers';
import { AppearanceTool } from './manager/AppearanceTool';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import type { Globals } from 'storybook/internal/types';
import { VIEW_MODE } from '../shared/viewMode';
import { globalsOf, schemeForGlobals, watchOsScheme } from './schemeSync';
import { STATUS_TAG } from './statusTags';
import { CHROME_THEMES } from './theme';

const APPEARANCE_ADDON = 'native-ui/appearance';

const tagBadges: TagBadgeParameters = [
  {
    tags: STATUS_TAG.nativeOnly,
    badge: {
      text: 'Native only',
      style: 'orange',
      tooltip: 'Full behavior needs a device or simulator; the web preview shows a fallback.',
    },
  },
  {
    tags: STATUS_TAG.stable,
    badge: { text: 'Stable', style: 'green', tooltip: 'Public API covered by semver.' },
    display: { sidebar: false, toolbar: [VIEW_MODE.docs, VIEW_MODE.story] },
  },
  ...defaultConfig,
];

addons.setConfig({
  theme: CHROME_THEMES[schemeForGlobals(undefined)],
  tagBadges,
  sidebar: {
    showRoots: true,
    collapsedRoots: ['patterns'],
  },
  toolbar: {
    title: { hidden: false },
    zoom: { hidden: false },
    eject: { hidden: false },
    copy: { hidden: false },
    fullscreen: { hidden: false },
  },
});

addons.register(APPEARANCE_ADDON, (api) => {
  let globals: Globals | undefined;
  const apply = () => {
    api.setOptions({ theme: CHROME_THEMES[schemeForGlobals(globals)] });
  };

  const onGlobals = (payload: unknown) => {
    globals = globalsOf(payload) ?? globals;
    apply();
  };

  const channel = addons.getChannel();

  channel.on(SET_GLOBALS, onGlobals);
  channel.on(GLOBALS_UPDATED, onGlobals);
  watchOsScheme(apply);

  addons.add(`${APPEARANCE_ADDON}/tool`, {
    type: types.TOOL,
    title: 'Appearance',
    match: ({ viewMode }) => viewMode === VIEW_MODE.story || viewMode === VIEW_MODE.docs,
    render: AppearanceTool,
  });
});
