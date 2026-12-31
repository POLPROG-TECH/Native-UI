import type { ChangeSettings, Settings } from './settings';
import type { SettingsTexts } from './texts';

export interface SettingsPartProps {
  settings: Settings;
  texts: SettingsTexts;
  onChange: ChangeSettings;
}
