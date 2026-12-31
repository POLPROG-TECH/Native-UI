import { useState } from 'react';
import { Text as RNText } from 'react-native';
import {
  Box,
  ListSwitchItem,
  SystemIcon,
  useTheme,
  type ListSwitchItemProps,
} from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => {
  const theme = useTheme();

  return (
    <RNText
      style={{
        fontSize: 20,
        width: 36,
        height: 36,
        lineHeight: 36,
        textAlign: 'center',
        backgroundColor: theme.colors.surfaceSecondary,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {children}
    </RNText>
  );
};

function Preference(props: Omit<ListSwitchItemProps, 'value' | 'onValueChange'>) {
  const [enabled, setEnabled] = useState(false);

  return <ListSwitchItem {...props} value={enabled} onValueChange={setEnabled} />;
}

export function ListSwitchItemWithSubtitleAndIcon() {
  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <Preference
        label="Dark Mode"
        subtitle="Use dark colors for the interface"
        icon={<EmojiIcon>🌙</EmojiIcon>}
      />
      <Preference
        label="Notifications"
        subtitle="Receive push alerts"
        icon={<EmojiIcon>🔔</EmojiIcon>}
      />
      <Preference
        label="Biometrics"
        subtitle="Use Face ID / fingerprint to unlock"
        icon={<EmojiIcon>🔐</EmojiIcon>}
      />
      <Preference
        label="Show info tips"
        subtitle="Icon as a SystemIcon render function"
        icon={({ color, size }) => <SystemIcon name="info" color={color} size={size} />}
        hideDivider
      />
    </Box>
  );
}
