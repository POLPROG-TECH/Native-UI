import { useState } from 'react';
import {
  Checkbox,
  Heading,
  Input,
  Radio,
  Select,
  Switch,
  Text,
  TextArea,
  VStack,
  type SelectOption,
} from '@polprog/native-ui';

const OPTIONS: SelectOption[] = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
];

const SectionLabel = ({ children }: { children: string }) => (
  <Text
    variant="caption"
    color="textSecondary"
    style={{
      fontSize: 11,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginTop: 24,
      marginBottom: 8,
    }}
  >
    {children}
  </Text>
);

export function WebCompatibilityFormComponents() {
  const [category, setCategory] = useState('a');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [option, setOption] = useState('a');

  return (
    <VStack spacing="md">
      <Heading level={2}>Form Components</Heading>

      <SectionLabel>Input</SectionLabel>
      <Input label="Email" placeholder="you@example.com" />

      <SectionLabel>TextArea</SectionLabel>
      <TextArea label="Description" placeholder="Enter a description..." />

      <SectionLabel>Select</SectionLabel>
      <Select label="Category" options={OPTIONS} value={category} onChange={setCategory} />

      <SectionLabel>Checkbox</SectionLabel>
      <Checkbox label="Accept terms" checked={acceptTerms} onChange={setAcceptTerms} />

      <SectionLabel>Switch</SectionLabel>
      <Switch label="Notifications" value={notifications} onValueChange={setNotifications} />

      <SectionLabel>Radio</SectionLabel>
      {OPTIONS.map(({ value, label }) => (
        <Radio
          key={value}
          label={label}
          selected={option === value}
          onPress={() => setOption(value)}
        />
      ))}
    </VStack>
  );
}
