/*
 * Compiled with the strictest flags of TypeScript, which must never reach the
 * sources of the library.
 */
import { useState } from 'react';
import {
  Button,
  configureGestures,
  NativeUIProvider,
  ReorderableList,
  Text,
  VStack,
  type ColorToken,
} from '@polprog/native-ui';
import { Card } from '@polprog/native-ui/components/Card';
import { createFormContext, textInputProps, useForm } from '@polprog/native-ui/forms';
import { gestureHandler } from '@polprog/native-ui/gesture-handler';
import { Heading } from '@polprog/native-ui/primitives/Heading';
import { useTheme } from '@polprog/native-ui/theme';
import { spacing } from '@polprog/native-ui/tokens';
import { Input } from '@polprog/native-ui/components/Input';

const COUNTER_COLOR: ColorToken = 'textSecondary';

const { FormProvider } = createFormContext<{ name: string }>();

configureGestures(gestureHandler);

function Counter() {
  const [count, setCount] = useState(0);
  const { borderRadius } = useTheme();

  return (
    <Card style={{ borderRadius: borderRadius.md, margin: spacing.md }}>
      <Heading>Counter</Heading>
      <Text color={COUNTER_COLOR}>{`Pressed ${count} times`}</Text>
      <Button title="Press" onPress={() => setCount((current) => current + 1)} />
    </Card>
  );
}

function NameForm() {
  const form = useForm({ initialValues: { name: '' }, onSubmit: () => undefined });

  return (
    <FormProvider form={form}>
      <Input label="Name" {...textInputProps(form.field('name'))} />
    </FormProvider>
  );
}

function Favorites() {
  const [names, setNames] = useState(['Daily', 'Savings']);

  return (
    <ReorderableList
      data={names}
      keyExtractor={(name) => name}
      itemLabel={(name) => name}
      renderItem={(name, { handle }) => (
        <Card>
          <Text>{name}</Text>
          {handle}
        </Card>
      )}
      onReorder={setNames}
    />
  );
}

export function App() {
  return (
    <NativeUIProvider config={{ colorMode: 'system' }}>
      <VStack gap="md">
        <Counter />
        <NameForm />
        <Favorites />
      </VStack>
    </NativeUIProvider>
  );
}
