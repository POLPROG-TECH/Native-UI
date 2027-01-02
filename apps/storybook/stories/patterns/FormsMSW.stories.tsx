import preview from '../../.storybook/preview';
import { within, userEvent, expect, waitFor, fn } from 'storybook/test';
import { OUTAGE_PASSWORD, REJECTED_PASSWORD } from '../../.storybook/msw/handlers';
import { mockNetwork } from '../../.storybook/msw/mockNetwork';
import { LoginForm } from '../examples/Network/LoginForm';
import loginFormSource from '../examples/Network/LoginForm.tsx?raw';

const EXAMPLE_EMAIL = 'alex@example.com';
const EXAMPLE_PASSWORD = 'example-password';

async function signIn(canvasElement: HTMLElement, password: string) {
  const canvas = within(canvasElement);
  await userEvent.type(canvas.getByTestId('login-email'), EXAMPLE_EMAIL);
  await userEvent.type(canvas.getByTestId('login-password'), password);
  await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
}

const meta = preview.meta({
  title: 'Patterns/Network · Forms',
  loaders: [mockNetwork()],
  component: LoginForm,
  parameters: {
    docs: {
      source: { code: loginFormSource },
      description: {
        component: [
          'Sign-in form that sends a request and shows its outcome. Storybook answers with a mock (MSW). The copied file calls `https://api.example.com/auth/login`: replace the URL with your endpoint.',
          '',
          'The stories cover a successful sign-in, wrong credentials and a server error. Each `play` function fills the form and checks what the user sees.',
          '',
          `On this page, sign in with the password \`${REJECTED_PASSWORD}\` or \`${OUTAGE_PASSWORD}\` to see each error.`,
        ].join('\n'),
      },
    },
  },
  args: { onSuccess: fn() },
  render: (args) => <LoginForm {...args} />,
});

export const HappyPath = meta.story({
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await signIn(canvasElement, EXAMPLE_PASSWORD);
    await waitFor(
      async () => {
        await expect(canvas.getByText(/welcome,/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
    await expect(args.onSuccess).toHaveBeenCalledTimes(1);
  },
});

export const InvalidCredentials = meta.story({
  name: 'Invalid credentials (401)',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await signIn(canvasElement, REJECTED_PASSWORD);
    await waitFor(
      async () => {
        await expect(await canvas.findByText(/invalid credentials/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
    await expect(args.onSuccess).not.toHaveBeenCalled();
  },
});

export const ServerError = meta.story({
  name: 'Server error (503)',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await signIn(canvasElement, OUTAGE_PASSWORD);
    await waitFor(
      async () => {
        await expect(await canvas.findByText(/service unavailable/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
    await expect(args.onSuccess).not.toHaveBeenCalled();
  },
});
