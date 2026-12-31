import preview from '../../.storybook/preview';
import { within, userEvent, expect, waitFor, fn } from 'storybook/test';
import { REJECTED_PASSWORD, mockEndpoints } from '../../.storybook/msw/handlers';
import { LoginForm } from '../examples/Network/LoginForm';
import loginFormSource from '../examples/Network/LoginForm.tsx?raw';

const EXAMPLE_EMAIL = 'alex@example.com';
const EXAMPLE_PASSWORD = 'example-password';

const meta = preview.meta({
  title: 'Patterns/Network · Forms',
  component: LoginForm,
  parameters: {
    docs: {
      source: { code: loginFormSource },
      description: {
        component: [
          'Sign-in form that sends a request and shows its outcome. Storybook answers with a mock (MSW). The copied file calls `https://api.example.com/auth/login`: replace the URL with your endpoint.',
          '',
          'The stories cover a successful sign-in, wrong credentials and a server error. Each `play` function fills the form and checks what the user sees.',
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
    await userEvent.type(canvas.getByTestId('login-email'), EXAMPLE_EMAIL);
    await userEvent.type(canvas.getByTestId('login-password'), EXAMPLE_PASSWORD);
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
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
    await userEvent.type(canvas.getByTestId('login-email'), EXAMPLE_EMAIL);
    await userEvent.type(canvas.getByTestId('login-password'), REJECTED_PASSWORD);
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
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
  parameters: {
    msw: { handlers: [mockEndpoints.loginUnavailable()] },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByTestId('login-email'), EXAMPLE_EMAIL);
    await userEvent.type(canvas.getByTestId('login-password'), EXAMPLE_PASSWORD);
    await userEvent.click(canvas.getByRole('button', { name: /sign in/i }));
    await waitFor(
      async () => {
        await expect(await canvas.findByText(/service unavailable/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
    await expect(args.onSuccess).not.toHaveBeenCalled();
  },
});
