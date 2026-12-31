import { useState } from 'react';
import { View } from 'react-native';
import { Button, Modal, Text, VStack } from '@polprog/native-ui';

export function DialogsInformationAlert() {
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <Button title="Show Info" variant="outline" onPress={() => setVisible(true)} />
      <Modal visible={visible} onClose={() => setVisible(false)} title="About Budgets">
        <VStack gap="md">
          <Text variant="body" color="textSecondary">
            Budgets help you track spending against planned limits. Set monthly budgets per category
            to get alerts when you're close to your limit.
          </Text>
          <Button title="Got It" onPress={() => setVisible(false)} />
        </VStack>
      </Modal>
    </View>
  );
}
