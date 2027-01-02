import { useId } from 'react';
import './controls.css';

interface ChoiceFieldProps<Value extends string> {
  label: string;
  /** Every value with its text, in the order on screen. */
  options: Record<Value, string>;
  value: Value;
  onChange: (value: Value) => void;
}

function hasKey<Value extends string>(options: Record<Value, string>, key: string): key is Value {
  return key in options;
}

export function ChoiceField<Value extends string>(props: ChoiceFieldProps<Value>) {
  const { label, options, value, onChange } = props;
  const groupName = useId();
  const values = Object.keys(options).filter((key) => hasKey(options, key));

  return (
    <fieldset className="nui-choice">
      <legend>{label}</legend>
      <div className="nui-choice-track">
        {values.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={groupName}
              checked={option === value}
              onChange={() => onChange(option)}
            />
            <span>{options[option]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
