import { useState } from 'react';
import { Pressable, View } from 'react-native';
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

const StackedTitle = () => {
  const theme = useTheme();

  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 17, fontWeight: '600', color: theme.colors.textPrimary }}>
        Workout
      </Text>
      <Text style={{ fontSize: 11, color: theme.colors.textSecondary, marginTop: 1 }}>
        Tue · 32 min
      </Text>
    </View>
  );
};

export function HeaderBarStackedTitleAndSubtitle({ onBack, ...props }: Partial<HeaderBarProps>) {
  const [isEditing, setIsEditing] = useState(false);
  const [backPresses, setBackPresses] = useState(0);

  const handleBack = () => {
    setBackPresses((count) => count + 1);
    onBack?.();
  };

  return (
    <>
      <HeaderBar
        renderTitle={() => <StackedTitle />}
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
