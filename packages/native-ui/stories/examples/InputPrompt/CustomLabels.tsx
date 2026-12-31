import { useState } from 'react';
import { Button, InputPrompt, Text } from '@polprog/native-ui';

export function InputPromptCustomLabels() {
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
        title="Set Goal"
        message="How much would you like to save this month?"
        placeholder="Amount"
        keyboardType="numeric"
        submitLabel="Save Goal"
        cancelLabel="Not Now"
        visible={visible}
        onSubmit={handleSubmit}
        onCancel={() => setVisible(false)}
      />
    </>
  );
}
