import { useState } from 'react';
import { Pressable } from 'react-native';
import { HeaderBar, Text, useTheme, type HeaderBarProps } from '@polprog/native-ui';

function EditButton({ isEditing, onPress }: { isEditing: boolean; onPress: () => void }) {
  const theme = useTheme();

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Text style={{ color: theme.colors.primaryText, fontSize: 17 }}>
        {isEditing ? 'Done' : 'Edit'}
      </Text>
    </Pressable>
  );
}

export function HeaderBarWithRightSlot({ onBack, ...props }: Partial<HeaderBarProps>) {
  const [isEditing, setIsEditing] = useState(false);
  const [backPresses, setBackPresses] = useState(0);

  const handleBack = () => {
    setBackPresses((count) => count + 1);
    onBack?.();
  };

  return (
    <>
      <HeaderBar
        title="Inbox"
        right={
          <EditButton isEditing={isEditing} onPress={() => setIsEditing((current) => !current)} />
        }
        {...props}
        onBack={handleBack}
      />
      {backPresses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Back presses: {backPresses}
        </Text>
      )}
    </>
  );
}
