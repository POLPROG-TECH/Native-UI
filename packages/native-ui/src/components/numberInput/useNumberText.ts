import { useEffect, useState } from 'react';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTheme } from '../../theme';
import { isDecimal } from '../../utils/decimal';
import { devWarn } from '../../utils/devWarn';
import {
  getNumberFormat,
  readDecimal,
  writeDecimal,
  type NumberFormat,
} from '../../utils/numberFormat';
import {
  evaluateNumber,
  isSameNumber,
  type NumberInputValue,
  type NumberReading,
  type NumberRules,
} from './evaluateNumber';

interface NumberTextInput {
  value: NumberInputValue;
  onChange: (value: NumberInputValue) => void;
  rules: NumberRules;
  locale: string;
}

interface TextState {
  text: string;
  value: NumberInputValue;
  format: NumberFormat;
  /** What the text meant under the limits of the moment it was written. */
  verdict: NumberInputValue;
}

export interface NumberText {
  text: string;
  isEditing: boolean;
  problem: string | undefined;
  change: (text: string) => void;
  setEditing: (isEditing: boolean) => void;
}

type ReadText = (text: string, format: NumberFormat) => NumberReading;

function writeValue(
  value: NumberInputValue,
  format: NumberFormat,
  minFractionDigits: number,
): string {
  if (typeof value !== 'string') {
    return '';
  }

  return isDecimal(value) ? writeDecimal(value, format, { minFractionDigits }) : value;
}

function rewriteText(stored: TextState, format: NumberFormat, minFractionDigits: number): string {
  const decimal = readDecimal(stored.text, stored.format);

  return decimal === null ? stored.text : writeDecimal(decimal, format, { minFractionDigits });
}

function useSyncedText({ value, locale, rules }: NumberTextInput, read: ReadText) {
  const { minFractionDigits } = rules;
  const format = getNumberFormat(locale);
  const write = (text: string): TextState => ({
    text,
    value,
    format,
    verdict: read(text, format).value,
  });
  const [stored, setState] = useState(() => write(writeValue(value, format, minFractionDigits)));
  const isSameValue = isSameNumber(stored.value, value);

  if (isSameValue && stored.format === format) {
    return { state: stored, setState };
  }

  const state = write(
    isSameValue
      ? rewriteText(stored, format, minFractionDigits)
      : writeValue(value, format, minFractionDigits),
  );

  setState(state);

  return { state, setState };
}

/**
 * A new limit can turn an accepted number into an error, and back. The value
 * carries that verdict, so the app has to hear of it although nobody typed.
 */
function useVerdictReport(
  verdict: NumberInputValue,
  { state, setState }: ReturnType<typeof useSyncedText>,
  onChange: NumberTextInput['onChange'],
): void {
  const onChangeRef = useLatestRef(onChange);

  useEffect(() => {
    if (isSameNumber(verdict, state.verdict)) {
      return;
    }

    setState({ ...state, value: verdict, verdict });
    onChangeRef.current(verdict);
  }, [verdict, state, setState, onChangeRef]);
}

function useValueWarning(value: NumberInputValue): void {
  useEffect(() => {
    if (value && !isDecimal(value)) {
      devWarn(`NumberInput: value "${value}" is not an exact decimal such as "1234.5".`);
    }
  }, [value]);
}

export function useNumberText(input: NumberTextInput): NumberText {
  const { onChange, rules } = input;
  const { labels } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const read: ReadText = (text, format) => evaluateNumber(text, { rules, format, labels });
  const synced = useSyncedText(input, read);
  const { state, setState } = synced;
  const { format } = state;
  const { value, problem } = read(state.text, format);

  useVerdictReport(value, synced, onChange);
  useValueWarning(input.value);

  const change = (text: string) => {
    const next = read(text, format).value;

    setState({ text, value: next, format, verdict: next });

    if (!isSameNumber(next, state.value)) {
      onChange(next);
    }
  };

  const setEditing = (next: boolean) => {
    setIsEditing(next);

    if (typeof value === 'string') {
      const options = { minFractionDigits: rules.minFractionDigits, isGrouped: !next };

      setState({ ...state, text: writeDecimal(value, format, options) });
    }
  };

  return { text: state.text, isEditing, problem, change, setEditing };
}
