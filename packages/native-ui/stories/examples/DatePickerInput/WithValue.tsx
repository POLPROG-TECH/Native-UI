import { useState } from 'react';
import { DatePickerInput, VStack } from '@polprog/native-ui';

export function DatePickerInputWithValue() {
  const [startDate, setStartDate] = useState('2024-06-15');
  const [meetingTime, setMeetingTime] = useState('14:30');
  const [eventStart, setEventStart] = useState('2024-06-15T14:30');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <DatePickerInput label="Start Date" value={startDate} onChange={setStartDate} />
      <DatePickerInput
        label="Meeting Time"
        value={meetingTime}
        mode="time"
        onChange={setMeetingTime}
      />
      <DatePickerInput
        label="Event Start"
        value={eventStart}
        mode="datetime"
        onChange={setEventStart}
      />
    </VStack>
  );
}
