import { useState } from 'react';
import { View } from 'react-native';
import { HeaderBar, Text, useTheme, type HeaderBarProps } from '@polprog/native-ui';

function BrandWordmark() {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
      <Text style={{ fontSize: 22, fontWeight: '700', color: theme.colors.textPrimary }}>
        Native
      </Text>
      <Text style={{ fontSize: 22, fontWeight: '700', color: theme.colors.primaryText }}>UI</Text>
    </View>
  );
}

export function HeaderBarCustomRenderTitle({ onBack, ...props }: Partial<HeaderBarProps>) {
  const [backPresses, setBackPresses] = useState(0);

  const handleBack = () => {
    setBackPresses((count) => count + 1);
    onBack?.();
  };

  return (
    <>
      <HeaderBar renderTitle={() => <BrandWordmark />} {...props} onBack={handleBack} />
      {backPresses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Back presses: {backPresses}
        </Text>
      )}
    </>
  );
}
