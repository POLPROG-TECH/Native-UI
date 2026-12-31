import { useState } from 'react';
import { Button, InputPrompt, Text } from '@polprog/native-ui';

export function InputPromptDefault() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (value: string) => {
    setSubmitted(value);
    setVisible(false);
  };

  return (
    <>
      <Button title="Open Prompt" onPress={() => setVisible(true)} />
      {submitted !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Submitted: {submitted}
        </Text>
      )}
      <InputPrompt
        title="Rename Item"
        placeholder="Enter new name"
        visible={visible}
        onSubmit={handleSubmit}
        onCancel={() => setVisible(false)}
      />
    </>
  );
}
