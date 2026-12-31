import { act, fireEvent, renderHook, screen } from '@testing-library/react';
import { Controller, useForm as useHookForm } from 'react-hook-form';
import { z } from 'zod';
import { Input } from '../../../src/components/Input';
import {
  fromController,
  schemaValidator,
  textInputProps,
  useForm,
} from '../../../src/modules/forms';
import { renderWithTheme } from '../../test-utils';

const passwords = z
  .object({
    password: z.string().min(8, 'At least 8 characters'),
    repeated: z.string(),
  })
  .refine(({ password, repeated }) => password === repeated, {
    message: 'The passwords differ',
    path: ['repeated'],
  });

describe('form adapters', () => {
  describe('GIVEN a Zod schema as the validator', () => {
    describe('WHEN the form is submitted with wrong values', () => {
      it('THEN each issue is shown on the field it names', async () => {
        const onSubmit = jest.fn();
        const { result } = renderHook(() =>
          useForm({
            initialValues: { password: 'longenough', repeated: 'different' },
            validate: schemaValidator(passwords),
            onSubmit,
          }),
        );

        await act(() => result.current.submit());

        expect(result.current.errors).toEqual({ repeated: 'The passwords differ' });
        expect(onSubmit).not.toHaveBeenCalled();
      });
    });

    describe('WHEN an issue belongs to no field', () => {
      it('THEN it blocks the submit as the error of the form', () => {
        const schema = z.object({ a: z.string() }).refine(() => false, 'Nothing changed');

        const errors = schemaValidator<{ a: string }>(schema)({ a: 'x' });

        expect(errors).toEqual({ fieldErrors: {}, formError: 'Nothing changed' });
      });
    });

    describe('WHEN an issue is about a field that has no value', () => {
      it('THEN it is on that field, and on the form in case the field is not shown', () => {
        const schema = z
          .object({ name: z.string(), phone: z.string().optional() })
          .refine(({ phone }) => Boolean(phone), { message: 'Enter a phone', path: ['phone'] });

        const errors = schemaValidator<{ name: string; phone?: string }>(schema)({ name: 'Ada' });

        expect(errors).toEqual({
          fieldErrors: { phone: 'Enter a phone' },
          formError: 'Enter a phone',
        });
      });
    });

    describe('WHEN a field has two issues', () => {
      it('THEN the first one is shown', () => {
        const schema = z.object({
          code: z.string().min(4, 'Too short').regex(/^\d+$/, 'Digits only'),
        });

        const errors = schemaValidator<{ code: string }>(schema)({ code: 'a' });

        expect(errors?.fieldErrors).toEqual({ code: 'Too short' });
      });
    });

    describe('WHEN the schema can only answer later', () => {
      it('THEN the developer is told to use asyncValidators', () => {
        const schema = {
          '~standard': {
            version: 1 as const,
            vendor: 'test',
            validate: () => Promise.resolve({}),
          },
        };

        expect(() => schemaValidator<{ a: string }>(schema)({ a: 'x' })).toThrow(/asyncValidators/);
      });
    });
  });

  describe('GIVEN a React Hook Form controller', () => {
    function HookForm({ onSubmit }: { onSubmit: (values: { email: string }) => void }) {
      const { control, handleSubmit } = useHookForm({ defaultValues: { email: '' } });

      return (
        <>
          <Controller
            control={control}
            name="email"
            rules={{ required: 'Enter an email' }}
            render={(controller) => (
              <Input label="Email" testID="email" {...textInputProps(fromController(controller))} />
            )}
          />
          <button onClick={handleSubmit((values) => onSubmit(values))}>Save</button>
        </>
      );
    }

    describe('WHEN an empty form is submitted and then corrected', () => {
      it('THEN the field shows the error, gets the focus, and the second try is sent', async () => {
        const onSubmit = jest.fn();

        renderWithTheme(<HookForm onSubmit={onSubmit} />);
        await act(async () => {
          fireEvent.click(screen.getByText('Save'));
        });

        expect(screen.getByRole('alert')).toHaveTextContent('Enter an email');
        expect(screen.getByTestId('email')).toHaveFocus();

        fireEvent.change(screen.getByTestId('email'), { target: { value: 'ada@example.com' } });
        await act(async () => {
          fireEvent.click(screen.getByText('Save'));
        });

        expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com' });
      });
    });
  });
});
