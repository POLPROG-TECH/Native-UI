import { useState } from 'react';
import { Select, SystemIcon, VStack, type SelectOption } from '@polprog/native-ui';

const priorityOptions: SelectOption<string>[] = [
  { label: 'Information', value: 'info', icon: (p) => <SystemIcon name="info" {...p} /> },
  { label: 'Warning', value: 'warning', icon: (p) => <SystemIcon name="alert" {...p} /> },
  { label: 'Done', value: 'done', icon: (p) => <SystemIcon name="check" {...p} /> },
];

export function SelectWithIconSlots() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Select label="Priority" options={priorityOptions} value={value} onChange={setValue} />
    </VStack>
  );
}
