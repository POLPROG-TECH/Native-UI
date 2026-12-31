import { useState } from 'react';
import { Box, SettingsSwitchRow } from '@polprog/native-ui';

export function SettingsRowWithSwitch() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifs, setNotifs] = useState(true);
  const [haptics, setHaptics] = useState(true);

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsSwitchRow label="Dark Mode" icon="🌙" value={darkMode} onValueChange={setDarkMode} />
      <SettingsSwitchRow label="Notifications" icon="🔔" value={notifs} onValueChange={setNotifs} />
      <SettingsSwitchRow
        label="Haptic Feedback"
        icon="📳"
        value={haptics}
        onValueChange={setHaptics}
        isLast
      />
    </Box>
  );
}
