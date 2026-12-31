/** @jsxRuntime classic */
/*
 * Storybook bundles manager addons with the classic JSX transform and does not
 * provide `react/jsx-runtime`, so `React` has to be in scope.
 */
import React from 'react';
import { useGlobals, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { Button, PopoverProvider, ToggleButton } from 'storybook/internal/components';
import { PaintBrushIcon } from '@storybook/icons';
import { styled, type StorybookTheme } from 'storybook/theming';
import {
  GLOBALS,
  GLOBAL_GROUPS,
  GLOBAL_KEY,
  type GlobalDefinition,
  type GlobalGroup,
  type GlobalKey,
} from '../globals/definitions';

const SUMMARY_KEYS: ReadonlyArray<GlobalKey> = [
  GLOBAL_KEY.theme,
  GLOBAL_KEY.preset,
  GLOBAL_KEY.device,
  GLOBAL_KEY.locale,
];

/* The popover opens below the toolbar, so it has to fit in the rest of the window. */
const PANEL_MAX_HEIGHT = 'min(560px, calc(100vh - 96px))';

/** Storybook types this only through the theme's `any` index signature, so it is checked here. */
function mutedText(theme: StorybookTheme): string {
  const value: unknown = theme.textMutedColor;

  return typeof value === 'string' ? value : theme.color.mediumdark;
}

const Panel = styled.div(({ theme }) => ({
  display: 'grid',
  alignContent: 'start',
  gap: 14,
  width: 340,
  maxHeight: PANEL_MAX_HEIGHT,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: '0 14px 14px',
  color: theme.color.defaultText,
}));

const Section = styled.section({ display: 'grid', gap: 8 });

const SectionTitle = styled.h2(({ theme }) => ({
  margin: 0,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: mutedText(theme),
}));

const Field = styled.div({ display: 'grid', gap: 6 });

const Scope = styled.p(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: 1,
  margin: '0 -14px',
  padding: '14px 14px 10px',
  fontSize: 12,
  lineHeight: 1.45,
  color: mutedText(theme),
  background: theme.background.content,
  borderBottom: `1px solid ${theme.appBorderColor}`,
}));

const FieldLabel = styled.span({ fontSize: 12, fontWeight: 600 });

const Options = styled.div({ display: 'flex', flexWrap: 'wrap', gap: 4 });

function optionTitle(key: GlobalKey, value: unknown): string {
  const definition: GlobalDefinition<string> = GLOBALS[key];

  return definition.options.find((option) => option.value === value)?.title ?? String(value);
}

function GlobalField({ globalKey }: { globalKey: GlobalKey }) {
  const [globals, updateGlobals] = useGlobals();
  const definition: GlobalDefinition<string> = GLOBALS[globalKey];
  const current: unknown = globals[globalKey] ?? definition.defaultValue;

  return (
    <Field role="group" aria-label={definition.title}>
      <FieldLabel>{definition.title}</FieldLabel>
      <Options>
        {definition.options.map((option) => (
          <ToggleButton
            key={option.value}
            size="small"
            variant="ghost"
            pressed={current === option.value}
            onClick={() => updateGlobals({ [globalKey]: option.value })}
          >
            {option.title}
          </ToggleButton>
        ))}
      </Options>
    </Field>
  );
}

function keysOf(group: GlobalGroup): GlobalKey[] {
  return Object.values(GLOBAL_KEY).filter((key) => GLOBALS[key].group === group);
}

function AppearancePanel({ prosePage }: { prosePage: boolean }) {
  return (
    <Panel>
      <Scope>{prosePage ? SCOPE_NOTE.prose : SCOPE_NOTE.previews}</Scope>
      {GLOBAL_GROUPS.map((group) => (
        <Section key={group} aria-label={group}>
          <SectionTitle>{group}</SectionTitle>
          {keysOf(group).map((key) => (
            <GlobalField key={key} globalKey={key} />
          ))}
        </Section>
      ))}
    </Panel>
  );
}

const PROSE_PAGE_TAG = 'unattached-mdx';

const SCOPE_NOTE = {
  previews:
    'Mode switches the whole Storybook; the other settings apply to stories and component previews.',
  prose:
    'This guide has no live previews, so only Mode changes it. The other settings apply to stories and component pages.',
} as const;

function useIsProsePage(): boolean {
  const api = useStorybookApi();
  const { storyId } = useStorybookState();
  const entry = storyId ? api.getCurrentStoryData() : undefined;

  return Boolean(entry?.tags.includes(PROSE_PAGE_TAG));
}

export function AppearanceTool() {
  const [globals] = useGlobals();
  const prosePage = useIsProsePage();
  const summary = SUMMARY_KEYS.map((key) => optionTitle(key, globals[key])).join(' · ');

  return (
    <PopoverProvider
      ariaLabel="Appearance settings"
      placement="bottom-start"
      popover={<AppearancePanel prosePage={prosePage} />}
    >
      <Button variant="ghost" size="small" ariaLabel="Appearance settings">
        <PaintBrushIcon />
        {summary}
      </Button>
    </PopoverProvider>
  );
}
