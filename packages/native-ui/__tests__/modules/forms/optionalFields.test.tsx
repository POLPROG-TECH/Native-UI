import { fireEvent, screen } from '@testing-library/react';
import { Checkbox } from '../../../src/components/Checkbox';
import { Input } from '../../../src/components/Input';
import { NumberInput, type NumberInputValue } from '../../../src/components/NumberInput';
import { Switch } from '../../../src/components/Switch';
import {
  checkboxProps,
  numberInputProps,
  switchProps,
  textInputProps,
  useForm,
} from '../../../src/modules/forms';
import { renderWithTheme } from '../../test-utils';

interface Contact {
  phone?: string;
  floor?: NumberInputValue;
  isPrivate?: boolean;
  isUrgent?: boolean;
}

function ContactForm() {
  const form = useForm<Contact>({ initialValues: {}, onSubmit: () => {} });

  return (
    <>
      <Input label="Phone" testID="phone" {...textInputProps(form.field('phone'))} />
      <NumberInput label="Floor" testID="floor" {...numberInputProps(form.field('floor'))} />
      <Switch accessibilityLabel="Private" {...switchProps(form.field('isPrivate'))} />
      <Checkbox label="Urgent" {...checkboxProps(form.field('isUrgent'))} />
      <output>{JSON.stringify(form.values)}</output>
      <button onClick={() => form.removeField('phone')}>Remove</button>
    </>
  );
}

describe('controls of optional fields', () => {
  describe('GIVEN a form whose fields have no values yet', () => {
    describe('WHEN it is drawn', () => {
      it('THEN every control is empty or off', () => {
        renderWithTheme(<ContactForm />);

        expect(screen.getByTestId('phone')).toHaveValue('');
        expect(screen.getByTestId('floor')).toHaveValue('');
        expect(screen.getByRole('switch', { name: 'Private' })).not.toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Urgent' })).not.toBeChecked();
      });
    });

    describe('WHEN a field is filled in and removed', () => {
      it('THEN its control is empty again', () => {
        renderWithTheme(<ContactForm />);
        fireEvent.change(screen.getByTestId('phone'), { target: { value: '600' } });

        expect(screen.getByRole('status')).toHaveTextContent('{"phone":"600"}');

        fireEvent.click(screen.getByText('Remove'));

        expect(screen.getByTestId('phone')).toHaveValue('');
        expect(screen.getByRole('status')).toHaveTextContent('{}');
      });
    });
  });
});
