import { ListSection, SettingsSwitchRow } from '@polprog/native-ui';
import type { SettingsPartProps } from './settingsPartProps';

export function NotificationSettings({ settings, texts, onChange }: SettingsPartProps) {
  return (
    <ListSection title={texts.notifications} grouped>
      <SettingsSwitchRow
        label={texts.reminders}
        subtitle={texts.remindersHint}
        value={settings.hasReminders}
        onValueChange={(hasReminders) => onChange({ hasReminders })}
        testID="reminders"
      />
      <SettingsSwitchRow
        label={texts.summary}
        subtitle={texts.summaryHint}
        value={settings.hasSummary}
        onValueChange={(hasSummary) => onChange({ hasSummary })}
        isLast
        testID="summary"
      />
    </ListSection>
  );
}
