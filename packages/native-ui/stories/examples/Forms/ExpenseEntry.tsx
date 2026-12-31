import { useState } from 'react';
import {
  Button,
  Checkbox,
  Heading,
  Input,
  Select,
  Text,
  TextArea,
  VStack,
} from '@polprog/native-ui';

export function FormsExpenseEntry() {
  const [saved, setSaved] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [isRecurring, setRecurring] = useState(false);

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Heading level={2}>New Entry</Heading>
      <VStack gap="md">
        <Input
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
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
          placeholder="Select category"
          value={category}
          onChange={setCategory}
          options={[
            { label: 'Food & Drinks', value: 'food' },
            { label: 'Transport', value: 'transport' },
            { label: 'Housing', value: 'housing' },
            { label: 'Entertainment', value: 'entertainment' },
            { label: 'Healthcare', value: 'health' },
            { label: 'Other', value: 'other' },
          ]}
        />
        <TextArea
          label="Notes"
          placeholder="Additional notes (optional)"
          value={notes}
          onChangeText={setNotes}
          numberOfLines={3}
        />
        <Checkbox label="Recurring expense" checked={isRecurring} onChange={setRecurring} />
      </VStack>
      <Button
        title="Save Entry"
        onPress={() => setSaved(`${description || 'Untitled'}, ${amount || '0.00'}`)}
      />
      {saved !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Saved: {saved}
        </Text>
      )}
    </VStack>
  );
}
