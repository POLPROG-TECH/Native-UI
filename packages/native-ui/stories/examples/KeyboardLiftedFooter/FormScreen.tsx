import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Input, KeyboardLiftedFooter, Text } from '@polprog/native-ui';

export function KeyboardLiftedFooterFormScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [saved, setSaved] = useState('');

  return (
    <View style={{ height: 360 }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Input label="Title" value={title} onChangeText={setTitle} />
        <Input label="Amount" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
        {saved !== '' && (
          <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
            Saved: {saved}
          </Text>
        )}
      </ScrollView>
      <KeyboardLiftedFooter style={{ padding: 16 }}>
        <Button
          title="Save"
          fullWidth
          onPress={() => setSaved(`${title || 'Untitled'}, ${amount || '0'}`)}
        />
      </KeyboardLiftedFooter>
    </View>
  );
}
