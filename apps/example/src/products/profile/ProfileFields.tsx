import { Input, MultiSelect, NumberInput, Switch, TextArea } from '@polprog/native-ui';
import {
  numberInputProps,
  switchProps,
  textInputProps,
  valueProps,
  type FormApi,
} from '@polprog/native-ui/forms';
import { MAX_HEADLINE_LENGTH, MAX_SKILLS, skillOptions, type Profile } from './profile';
import { useSkillSearch } from './useSkillSearch';

function SkillsField({ form }: { form: FormApi<Profile> }) {
  const { options, status, search } = useSkillSearch();
  const field = form.field('skills');

  return (
    <MultiSelect
      label="Skills"
      required
      hint={`Up to ${MAX_SKILLS}, shown in the order you choose them`}
      options={options}
      selectedOptions={skillOptions(field.value)}
      status={status}
      onSearch={search}
      maxSelected={MAX_SKILLS}
      testID="skills"
      {...valueProps(field)}
    />
  );
}

export function ProfileFields({ form }: { form: FormApi<Profile> }) {
  const handle = form.field('handle');
  const headline = form.field('headline');

  return (
    <>
      <Input label="Name" required testID="name" {...textInputProps(form.field('name'))} />
      <Input
        label="Handle"
        required
        hint={handle.isValidating ? 'Checking...' : 'Try grace, it is taken'}
        autoCapitalize="none"
        autoCorrect={false}
        testID="handle"
        {...textInputProps(handle)}
      />
      <TextArea
        label="Headline"
        hint={`${headline.value.length} of ${MAX_HEADLINE_LENGTH} characters`}
        testID="headline"
        {...textInputProps(headline)}
      />
      <NumberInput
        label="Rate in EUR per hour"
        hint="Leave empty to show it on request"
        min="1"
        max="1000"
        maxFractionDigits={2}
        testID="rate"
        {...numberInputProps(form.field('hourlyRate'))}
      />
      <SkillsField form={form} />
      <Switch
        label="Available for work"
        testID="available"
        {...switchProps(form.field('isAvailable'))}
      />
    </>
  );
}
