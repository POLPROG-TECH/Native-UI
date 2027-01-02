import { useId, type CSSProperties } from 'react';
import './controls.css';

type FillStyle = CSSProperties & { '--fill': string };

export interface ValueRange {
  min: number;
  max: number;
  step: number;
}

interface RangeFieldProps {
  label: string;
  hint: string;
  value: number;
  range: ValueRange;
  /** @default a percent */
  format?: (value: number) => string;
  onChange: (value: number) => void;
}

const FULL_PERCENT = 100;

const percent = (value: number) => `${value}%`;

export function RangeField(props: RangeFieldProps) {
  const { label, hint, value, range, format = percent, onChange } = props;
  const fieldId = useId();
  const hintId = useId();
  const share = (value - range.min) / (range.max - range.min);
  const fill: FillStyle = { '--fill': percent(share * FULL_PERCENT) };

  return (
    <div className="nui-range">
      <label htmlFor={fieldId}>{label}</label>
      <output htmlFor={fieldId}>{format(value)}</output>
      <input
        id={fieldId}
        type="range"
        {...range}
        value={value}
        style={fill}
        aria-valuetext={format(value)}
        aria-describedby={hintId}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <p id={hintId} className="nui-range-hint">
        {hint}
      </p>
    </div>
  );
}
