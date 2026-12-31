import { useState } from 'react';
import { Box, DatePickerInput, Text, VStack } from '@polprog/native-ui';

export function DatePickerInputModes() {
  const [date, setDate] = useState('2024-06-15');
  const [time, setTime] = useState('09:30');
  const [datetime, setDatetime] = useState('2024-06-15T09:30');

  return (
    <VStack gap="lg" style={{ maxWidth: 360 }}>
      <Box>
        <Text variant="caption" color="textTertiary">
          mode=&quot;date&quot;
        </Text>
        <DatePickerInput label="Date" value={date} mode="date" onChange={setDate} />
      </Box>
      <Box>
        <Text variant="caption" color="textTertiary">
          mode=&quot;time&quot;
        </Text>
        <DatePickerInput label="Time" value={time} mode="time" onChange={setTime} />
      </Box>
      <Box>
        <Text variant="caption" color="textTertiary">
          mode=&quot;datetime&quot;
        </Text>
        <DatePickerInput label="DateTime" value={datetime} mode="datetime" onChange={setDatetime} />
      </Box>
    </VStack>
  );
}
