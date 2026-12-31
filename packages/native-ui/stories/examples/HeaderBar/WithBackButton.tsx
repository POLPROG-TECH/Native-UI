import { useState } from 'react';
import { HeaderBar, Text, type HeaderBarProps } from '@polprog/native-ui';

export function HeaderBarWithBackButton({ onBack, ...props }: Partial<HeaderBarProps>) {
  const [backPresses, setBackPresses] = useState(0);

  const handleBack = () => {
    setBackPresses((count) => count + 1);
    onBack?.();
  };

  return (
    <>
      <HeaderBar title="Profile" {...props} onBack={handleBack} />
      {backPresses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Back presses: {backPresses}
        </Text>
      )}
    </>
  );
}
