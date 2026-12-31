import { useState } from 'react';
import { Button, Checkbox, Input, Switch, Text, VStack } from '@polprog/native-ui';
import {
  checkboxProps,
  createFormContext,
  switchProps,
  textInputProps,
  useForm,
} from '@polprog/native-ui/forms';

interface Profile {
  name: string;
  isPublic: boolean;
  wantsNews: boolean;
}

const { FormProvider, useFormContext, useFormField } = createFormContext<Profile>();

function NameField() {
  return <Input label="Name" required {...textInputProps(useFormField('name'))} />;
}

function VisibilityField() {
  return <Switch label="Public profile" {...switchProps(useFormField('isPublic'))} />;
}

function NewsField() {
  return <Checkbox label="Send me news" {...checkboxProps(useFormField('wantsNews'))} />;
}

function SaveButton() {
  const { isDirty, isSubmitting, submit } = useFormContext();

  return <Button title="Save" disabled={!isDirty} loading={isSubmitting} onPress={submit} />;
}

export function FormStateSharedFields() {
  const [saved, setSaved] = useState<Profile>({ name: 'Ada', isPublic: false, wantsNews: true });
  const form = useForm<Profile>({
    initialValues: saved,
    validate: ({ name }) => ({ fieldErrors: { name: name ? undefined : 'Enter a name' } }),
    onSubmit: setSaved,
  });

  return (
    <FormProvider form={form}>
      <VStack gap="md" style={{ maxWidth: 360 }}>
        <NameField />
        <VisibilityField />
        <NewsField />
        <SaveButton />
        <Text variant="caption" color="textSecondary">
          Saved: {saved.name}, {saved.isPublic ? 'public' : 'private'},{' '}
          {saved.wantsNews ? 'with news' : 'no news'}
        </Text>
      </VStack>
    </FormProvider>
  );
}
