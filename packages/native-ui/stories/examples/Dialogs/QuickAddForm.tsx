import { useState } from 'react';
import { View } from 'react-native';
import { Button, Input, Modal, Select, Text, VStack, type SelectOption } from '@polprog/native-ui';

const categoryOptions: SelectOption<string>[] = [
  { label: 'Food', value: 'food' },
  { label: 'Transport', value: 'transport' },
  { label: 'Other', value: 'other' },
];

export function DialogsQuickAddForm() {
  const [visible, setVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [saved, setSaved] = useState('');
  const [category, setCategory] = useState<string | null>(null);

  const save = () => {
    setSaved(`${description || 'Untitled'}, ${amount || '0.00'}`);
    setVisible(false);
  };

  return (
    <View>
      <Button title="Quick Add" onPress={() => setVisible(true)} />
      {saved !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Saved: {saved}
        </Text>
      )}
      <Modal visible={visible} onClose={() => setVisible(false)} title="Add Entry">
        <VStack gap="md">
          <Input
            label="Amount"
            placeholder="0.00"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
            required
          />
          <Input
            label="Description"
            placeholder="What was this for?"
            value={description}
            onChangeText={setDescription}
            required
          />
          <Select
            label="Category"
            placeholder="Select"
            value={category}
            options={categoryOptions}
            onChange={setCategory}
          />
          <Button title="Save" onPress={save} />
        </VStack>
      </Modal>
    </View>
  );
}
