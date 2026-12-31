import { Banner, Button, Input, Text, VStack } from '@polprog/native-ui';
import { textInputProps, useForm } from '@polprog/native-ui/forms';

interface Account {
  handle: string;
  password: string;
}

const MIN_PASSWORD_LENGTH = 8;
const TAKEN_HANDLE = 'ada';
const ANSWER_DELAY_MS = 400;

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, ANSWER_DELAY_MS));

/** Stands in for a server that knows one account. */
async function checkHandle(handle: string): Promise<string | undefined> {
  await wait();

  return handle === TAKEN_HANDLE ? 'This handle is taken' : undefined;
}

function validate({ handle, password }: Account) {
  const isShort = password.length < MIN_PASSWORD_LENGTH;

  return {
    fieldErrors: {
      handle: handle ? undefined : 'Enter a handle',
      password: isShort ? `Use at least ${MIN_PASSWORD_LENGTH} characters` : undefined,
    },
  };
}

export function FormStatePlayground({ onSubmit }: { onSubmit?: (values: Account) => void }) {
  const form = useForm<Account>({
    initialValues: { handle: '', password: '' },
    validate,
    asyncValidators: { handle: checkHandle },
    onSubmit: async (values) => {
      await wait();
      onSubmit?.(values);
    },
    onSubmitError: () => ({ formError: 'Saving failed. Nothing was lost, try again.' }),
  });
  const handle = form.field('handle');

  return (
    <VStack gap="sm" style={{ maxWidth: 360 }}>
      {form.formError ? <Banner variant="error" message={form.formError} /> : null}
      <Input
        label="Handle"
        hint={handle.isValidating ? 'Checking...' : `Try ${TAKEN_HANDLE}`}
        required
        autoCapitalize="none"
        {...textInputProps(handle)}
      />
      <Input
        label="Password"
        required
        secureTextEntry
        {...textInputProps(form.field('password'))}
      />
      <Button title="Create account" loading={form.isSubmitting} onPress={form.submit} />
      <Button title="Reset" variant="ghost" onPress={() => form.reset()} />
      <Text variant="caption" color="textSecondary">
        {form.isDirty ? 'Unsaved changes' : 'No changes'}
      </Text>
    </VStack>
  );
}
