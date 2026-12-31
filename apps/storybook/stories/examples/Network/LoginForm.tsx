import { useState } from 'react';
import { Button, Card, Heading, Input, Text, VStack } from '@polprog/native-ui';

/** Your endpoint. It answers `POST` with `{ user: { email } }`, or `{ message }` on failure. */
const LOGIN_URL = 'https://api.example.com/auth/login';

interface Credentials {
  email: string;
  password: string;
}

const LOGIN_STATUS = {
  idle: 'idle',
  loading: 'loading',
  error: 'error',
  success: 'success',
} as const;

type LoginState =
  | { status: typeof LOGIN_STATUS.idle }
  | { status: typeof LOGIN_STATUS.loading }
  | { status: typeof LOGIN_STATUS.error; message: string }
  | { status: typeof LOGIN_STATUS.success; email: string };

function field(value: unknown, key: string): unknown {
  return typeof value === 'object' && value !== null ? Reflect.get(value, key) : undefined;
}

async function logIn(credentials: Credentials): Promise<string> {
  const response = await fetch(LOGIN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message = field(body, 'message');

    throw new Error(typeof message === 'string' ? message : `Status ${response.status}`);
  }

  const email = field(field(body, 'user'), 'email');

  if (typeof email !== 'string') {
    throw new Error('The server sent an unexpected response.');
  }

  return email;
}

export interface LoginFormProps {
  onSuccess?: (email: string) => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState<LoginState>({ status: LOGIN_STATUS.idle });
  const loading = state.status === LOGIN_STATUS.loading;

  const handleSubmit = async () => {
    setState({ status: LOGIN_STATUS.loading });

    try {
      const signedInEmail = await logIn({ email, password });

      setState({ status: LOGIN_STATUS.success, email: signedInEmail });
      onSuccess?.(signedInEmail);
    } catch (error) {
      setState({
        status: LOGIN_STATUS.error,
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Heading level={3}>Sign in</Heading>
      <Input
        label="Email"
        placeholder="you@example.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        testID="login-email"
      />
      <Input
        label="Password"
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={state.status === LOGIN_STATUS.error ? state.message : undefined}
        testID="login-password"
      />
      <Button
        title={loading ? 'Signing in…' : 'Sign in'}
        onPress={() => void handleSubmit()}
        disabled={loading}
      />
      {state.status === LOGIN_STATUS.success && (
        <Card>
          <Text variant="body">Welcome, {state.email}</Text>
        </Card>
      )}
    </VStack>
  );
}
