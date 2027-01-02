import { ChoiceField } from '../../controls/ChoiceField';
import { RangeField } from '../../controls/RangeField';
import { CORNER_RANGE, TINT_RANGE, type EditorSettings } from '../editorConfig';
import { useEditorCopy } from '../editorCopy';
import type { ChangeSettings, ColorEntry } from '../useEditorSettings';
import { ColorField } from './ColorField';

interface SettingsPanelProps {
  settings: EditorSettings;
  entry: ColorEntry;
  onChange: ChangeSettings;
  onReset: () => void;
}

function LookFields({ settings, onChange, onReset }: Omit<SettingsPanelProps, 'entry'>) {
  const copy = useEditorCopy();

  return (
    <div className="nui-editor-look">
      <RangeField
        label={copy.tint}
        hint={copy.tintHint}
        value={settings.tint}
        range={TINT_RANGE}
        onChange={(tint) => onChange({ tint })}
      />
      <RangeField
        label={copy.corners}
        hint={copy.cornersHint}
        value={settings.corners}
        range={CORNER_RANGE}
        onChange={(corners) => onChange({ corners })}
      />
      <ChoiceField
        label={copy.contrast}
        options={copy.contrasts}
        value={settings.contrast}
        onChange={(contrast) => onChange({ contrast })}
      />
      <ChoiceField
        label={copy.label}
        options={copy.labels}
        value={settings.label}
        onChange={(label) => onChange({ label })}
      />
      <ChoiceField
        label={copy.motion}
        options={copy.motions}
        value={settings.motion}
        onChange={(motion) => onChange({ motion })}
      />
      <button type="button" className="nui-editor-button nui-editor-reset" onClick={onReset}>
        {copy.reset}
      </button>
    </div>
  );
}

export function SettingsPanel({ settings, entry, onChange, onReset }: SettingsPanelProps) {
  const copy = useEditorCopy();

  return (
    <section className="nui-editor-panel nui-editor-settings" aria-label={copy.settingsLabel}>
      <ColorField color={settings.color} entry={entry} />
      <LookFields settings={settings} onChange={onChange} onReset={onReset} />
    </section>
  );
}
