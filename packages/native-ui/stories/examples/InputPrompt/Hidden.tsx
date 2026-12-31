import { useState } from 'react';
import { InputPrompt, Text, VStack } from '@polprog/native-ui';

export function InputPromptHidden() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md">
      <Text variant="body" color="textSecondary">
        The InputPrompt below has visible=false. Nothing is rendered.
      </Text>
      <InputPrompt
        visible={false}
        title="Hidden Prompt"
        onSubmit={() => setLastAction('Submit')}
        onCancel={() => setLastAction('Cancel')}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}
