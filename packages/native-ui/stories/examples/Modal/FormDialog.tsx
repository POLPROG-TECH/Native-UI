import { useState } from 'react';
import { Button, HStack, Input, Modal, Text, VStack } from '@polprog/native-ui';

export function ModalFormDialog() {
  const [visible, setVisible] = useState(false);
  const [projectName, setProjectName] = useState('My Project');
  const [savedName, setSavedName] = useState('');

  const save = () => {
    setSavedName(projectName);
    setVisible(false);
  };

  return (
    <>
      <Button title="Rename Project" variant="outline" onPress={() => setVisible(true)} />
      {savedName !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Project name: {savedName}
        </Text>
      )}
      <Modal
        visible={visible}
        onClose={() => setVisible(false)}
        title="Rename Project"
        footer={
          <HStack gap="sm" justify="flex-end">
            <Button title="Cancel" variant="ghost" onPress={() => setVisible(false)} />
            <Button title="Save" onPress={save} />
          </HStack>
        }
      >
        <VStack gap="md">
          <Input
            label="Project Name"
            placeholder="Enter new name"
            value={projectName}
            onChangeText={setProjectName}
          />
        </VStack>
      </Modal>
    </>
  );
}
