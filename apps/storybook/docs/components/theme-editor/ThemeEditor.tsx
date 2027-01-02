import { useDeferredValue, useMemo } from 'react';
import { Source } from '@storybook/addon-docs/blocks';
import { schemeForGlobals } from '../../../.storybook/schemeSync';
import { useDocsGlobal } from '../../../shared/docsGlobals';
import { SCHEME } from '../../../shared/scheme';
import { ResolvedThemes } from '../search/ResolvedThemes';
import { SettingsPanel } from './controls/SettingsPanel';
import type { EditorSettings } from './editorConfig';
import { useEditorCopy } from './editorCopy';
import { ThemePreview } from './preview/ThemePreview';
import { BrandNotice } from './results/BrandNotice';
import { ContrastTable } from './results/ContrastTable';
import { codeOf, configOf } from './themeOutput';
import { useEditorSettings } from './useEditorSettings';
import '../editors/editorShell.css';
import './themeEditor.css';

function Results({ settings }: { settings: EditorSettings }) {
  const copy = useEditorCopy();
  const scheme = useDocsGlobal(schemeForGlobals);
  const config = useMemo(() => configOf(settings), [settings]);

  return (
    <>
      <BrandNotice settings={settings} />
      <ThemePreview config={config} />
      <section className="nui-editor-section">
        <h2 className="nui-editor-heading">{copy.codeTitle}</h2>
        <Source code={codeOf(settings)} language="tsx" dark={scheme === SCHEME.dark} />
      </section>
      <section className="nui-editor-section">
        <h2 className="nui-editor-heading">{copy.contrastTitle}</h2>
        <p className="nui-editor-lead">{copy.contrastLead}</p>
        <ResolvedThemes config={config}>
          {({ light, dark }) => (
            <ContrastTable
              schemes={{ light: light.colors, dark: dark.colors }}
              leastTextContrast={light.minTextContrast}
            />
          )}
        </ResolvedThemes>
      </section>
    </>
  );
}

/** The controls answer at once; the preview follows when the browser has time. */
export function ThemeEditor() {
  const { settings, entry, change, reset } = useEditorSettings();
  const settled = useDeferredValue(settings);

  return (
    <div className="nui-editor">
      <SettingsPanel settings={settings} entry={entry} onChange={change} onReset={reset} />
      <Results settings={settled} />
    </div>
  );
}
