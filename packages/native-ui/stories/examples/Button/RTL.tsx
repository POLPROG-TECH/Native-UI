import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { Box, Button, Text, VStack } from '@polprog/native-ui';

export function ButtonRTL() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box style={{ direction: 'rtl', maxWidth: 360 }}>
      <VStack gap="md">
        <Button
          title="حفظ التغييرات"
          icon={<RNText style={{ fontSize: 16 }}>💾</RNText>}
          onPress={() => setLastAction('حفظ التغييرات')}
        />
        <Button title="إلغاء" variant="ghost" onPress={() => setLastAction('إلغاء')} />
        <Button title="حذف الحساب" variant="danger" onPress={() => setLastAction('حذف الحساب')} />
      </VStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}
