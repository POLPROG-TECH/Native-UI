import { useCallback, useState } from 'react';
import { normaliseHex } from '@polprog/native-ui';
import { DEFAULT_SETTINGS, type EditorSettings } from './editorConfig';

const HEX_MARK = '#';

export type ChangeSettings = (patch: Partial<Omit<EditorSettings, 'color'>>) => void;

export interface ColorEntry {
  /** What stands in the text field, also while it is not a color yet. */
  text: string;
  isValid: boolean;
  enter: (text: string) => void;
}

function parseColor(text: string): string | undefined {
  const trimmed = text.trim();
  const hex = trimmed.startsWith(HEX_MARK) ? trimmed : `${HEX_MARK}${trimmed}`;

  return normaliseHex(hex)?.toUpperCase();
}

/** A text that is not a color keeps the last valid one on screen. */
export function useEditorSettings() {
  const [settings, setSettings] = useState<EditorSettings>(DEFAULT_SETTINGS);
  const [text, setText] = useState<string>(DEFAULT_SETTINGS.color);
  const enter = useCallback((next: string) => {
    const color = parseColor(next);

    setText(next);

    if (color) {
      setSettings((current) => ({ ...current, color }));
    }
  }, []);
  const change: ChangeSettings = useCallback(
    (patch) => setSettings((current) => ({ ...current, ...patch })),
    [],
  );
  const reset = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    setText(DEFAULT_SETTINGS.color);
  }, []);
  const entry: ColorEntry = { text, isValid: parseColor(text) !== undefined, enter };

  return { settings, entry, change, reset };
}
