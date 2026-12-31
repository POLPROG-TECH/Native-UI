import { useState } from 'react';
import { Button, InputPrompt } from '@polprog/native-ui';

export function LongTextsPromptActions() {
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);

  return (
    <>
      <Button title="Rename the report" onPress={() => setVisible(true)} />
      <InputPrompt
        visible={visible}
        title="Name of the report"
        message="Everyone who can open the report sees the new name at once."
        submitLabel="Save the report under the new name"
        cancelLabel="Keep the name it has now"
        onSubmit={close}
        onCancel={close}
      />
    </>
  );
}
