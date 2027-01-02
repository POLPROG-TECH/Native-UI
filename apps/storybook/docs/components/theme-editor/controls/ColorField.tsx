import { useId } from 'react';
import { SAMPLE_BRANDS, type SampleBrand } from '../editorConfig';
import { useEditorCopy } from '../editorCopy';
import type { ColorEntry } from '../useEditorSettings';

interface ColorFieldProps {
  color: string;
  entry: ColorEntry;
}

const SAMPLES = Object.keys(SAMPLE_BRANDS).filter(
  (name): name is SampleBrand => name in SAMPLE_BRANDS,
);

function HexField({ entry }: { entry: ColorEntry }) {
  const copy = useEditorCopy();
  const fieldId = useId();
  const hintId = useId();

  return (
    <div className="nui-editor-hex">
      <label htmlFor={fieldId}>{copy.hexLabel}</label>
      <input
        id={fieldId}
        type="text"
        value={entry.text}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-invalid={!entry.isValid}
        aria-describedby={hintId}
        onChange={(event) => entry.enter(event.target.value)}
      />
      <p id={hintId} data-invalid={!entry.isValid} aria-live="polite">
        {entry.isValid ? copy.hexHint : copy.hexError}
      </p>
    </div>
  );
}

function Samples({ color, entry }: ColorFieldProps) {
  const copy = useEditorCopy();

  return (
    <div className="nui-editor-samples" role="group" aria-label={copy.samplesLabel}>
      {SAMPLES.map((name) => (
        <button
          key={name}
          type="button"
          title={copy.samples[name]}
          aria-label={copy.samples[name]}
          aria-pressed={color === SAMPLE_BRANDS[name]}
          style={{ backgroundColor: SAMPLE_BRANDS[name] }}
          onClick={() => entry.enter(SAMPLE_BRANDS[name])}
        />
      ))}
    </div>
  );
}

export function ColorField({ color, entry }: ColorFieldProps) {
  const copy = useEditorCopy();

  return (
    <div className="nui-editor-color">
      <h2 className="nui-editor-title">{copy.colorTitle}</h2>
      <div className="nui-editor-color-row">
        <input
          type="color"
          className="nui-editor-well"
          aria-label={copy.pickerLabel}
          value={color.toLowerCase()}
          onChange={(event) => entry.enter(event.target.value.toUpperCase())}
        />
        <HexField entry={entry} />
      </div>
      <Samples color={color} entry={entry} />
    </div>
  );
}
