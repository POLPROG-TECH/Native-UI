import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { Input } from '../../../src/components/Input';
import {
  INVALID_NUMBER,
  NumberInput,
  type NumberInputValue,
} from '../../../src/components/NumberInput';
import { numberInputProps, textInputProps, useForm } from '../../../src/modules/forms';
import { decimalToMinorUnits } from '../../../src/utils/decimal';
import { renderWithTheme } from '../../test-utils';

/* Without a type annotation on purpose: the inferred type must still fit the field. */
const INITIAL = { title: 'Lunch', amount: null as NumberInputValue };

function ExpenseForm({ onSave }: { onSave: (cents: number) => void }) {
  const form = useForm({
    initialValues: INITIAL,
    validate: ({ amount }) => ({
      fieldErrors: {
        amount: amount === null || amount === INVALID_NUMBER ? 'Enter an amount' : undefined,
      },
    }),
    onSubmit: ({ amount }) => {
      if (amount !== null && amount !== INVALID_NUMBER) {
        onSave(decimalToMinorUnits(amount, 2));
      }
    },
  });

  return (
    <>
      <Input label="Title" {...textInputProps(form.field('title'))} />
      <NumberInput
        label="Amount"
        maxFractionDigits={2}
        testID="amount"
        {...numberInputProps(form.field('amount'))}
      />
      <button onClick={form.submit}>Save</button>
      <button onClick={() => form.reset()}>Reset</button>
    </>
  );
}

async function save() {
  await act(async () => {
    fireEvent.click(screen.getByText('Save'));
  });
}

describe('NumberInput in a form', () => {
  describe('GIVEN an amount that only starts like a number', () => {
    describe('WHEN the form is submitted', () => {
      it('THEN nothing is saved, the reason shows and the field takes the focus', async () => {
        const onSave = jest.fn();

        renderWithTheme(<ExpenseForm onSave={onSave} />);
        fireEvent.change(screen.getByTestId('amount'), { target: { value: '12.50abc' } });
        await save();

        await waitFor(() => expect(screen.getByTestId('amount')).toHaveFocus());

        expect(onSave).not.toHaveBeenCalled();
        expect(screen.getByRole('alert')).toHaveTextContent('Enter a number');
      });
    });
  });

  describe('GIVEN an amount typed without leaving the field', () => {
    describe('WHEN the form is submitted', () => {
      it('THEN the exact amount is saved', async () => {
        const onSave = jest.fn();

        renderWithTheme(<ExpenseForm onSave={onSave} />);
        fireEvent.focus(screen.getByTestId('amount'));
        fireEvent.change(screen.getByTestId('amount'), { target: { value: '1,234.5' } });
        await save();

        expect(onSave).toHaveBeenCalledWith(123450);
      });
    });
  });

  describe('GIVEN invalid text', () => {
    describe('WHEN the form is reset', () => {
      it('THEN the text and the message are gone', async () => {
        renderWithTheme(<ExpenseForm onSave={jest.fn()} />);
        fireEvent.change(screen.getByTestId('amount'), { target: { value: 'x' } });
        await save();
        fireEvent.click(screen.getByText('Reset'));

        expect(screen.getByTestId('amount')).toHaveValue('');
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      });
    });
  });
});
