import { useState } from 'react';
import { Button, InputPrompt, Text, type InputPromptProps } from '@polprog/native-ui';

export function InputPromptPlayground({
  visible: initialVisible = true,
  onSubmit,
  onCancel,
  ...props
}: Partial<InputPromptProps>) {
  const [visible, setVisible] = useState(initialVisible);
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (value: string) => {
    setSubmitted(value);
    setVisible(false);
    onSubmit?.(value);
  };

  const handleCancel = () => {
    setVisible(false);
    onCancel?.();
  };

  return (
    <>
      {!visible && <Button title="Open Prompt" onPress={() => setVisible(true)} />}
      {submitted !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Submitted: {submitted}
        </Text>
      )}
      <InputPrompt
        title="Rename Item"
        placeholder="Enter new name"
        {...props}
        visible={visible}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </>
  );
}
