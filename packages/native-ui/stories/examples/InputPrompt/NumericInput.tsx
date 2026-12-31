import { useState } from 'react';
import { Button, InputPrompt, Text } from '@polprog/native-ui';

export function InputPromptNumericInput() {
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
        title="Set Budget"
        message="Enter your monthly budget amount."
        placeholder="0.00"
        keyboardType="decimal-pad"
        visible={visible}
        onSubmit={handleSubmit}
        onCancel={() => setVisible(false)}
      />
    </>
  );
}
