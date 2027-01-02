import { useState } from 'react';
import {
  NativeUIProvider,
  Switch,
  useTheme,
  VStack,
  type NativeUIConfig,
} from '@polprog/native-ui';

type SwitchTokens = NonNullable<NonNullable<NativeUIConfig['components']>['switch']>;

function Setting({ label, tokens }: { label: string; tokens: SwitchTokens }) {
  const { colors, isDark } = useTheme();
  const [value, setValue] = useState(true);

  return (
    <NativeUIProvider
      config={{
        colorMode: isDark ? 'dark' : 'light',
        customAccent: colors.primary,
        components: { switch: tokens },
      }}
    >
      <Switch value={value} onValueChange={setValue} label={label} />
    </NativeUIProvider>
  );
}

export function SwitchAppearance() {
  return (
    <VStack gap="md">
      <Setting label="themed" tokens={{ appearance: 'themed' }} />
      <Setting label="platform" tokens={{ appearance: 'platform' }} />
      <Setting
        label="themed, larger"
        tokens={{ appearance: 'themed', trackWidth: 64, trackHeight: 36, thumbSize: 30 }}
      />
    </VStack>
  );
}
