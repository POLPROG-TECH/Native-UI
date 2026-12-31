import { useState } from 'react';
import { Button, InputPrompt, Text } from '@polprog/native-ui';

export function InputPromptWithMessage() {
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
        title="Add Note"
        message="Enter a short description for this entry."
        placeholder="e.g. Coffee with friends"
        visible={visible}
        onSubmit={handleSubmit}
        onCancel={() => setVisible(false)}
      />
    </>
  );
}
