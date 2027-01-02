import { Input, MultiSelect, NumberInput, Select, TextArea } from '@polprog/native-ui';
import {
  numberInputProps,
  textInputProps,
  valueProps,
  type FormApi,
} from '@polprog/native-ui/forms';
import { CURRENCY } from '../shared/money';
import { CATEGORIES, DAYS, PEOPLE, type ExpenseDraft } from './expense';

const SMALLEST_AMOUNT = '0.01';
const LARGEST_AMOUNT = '1000000';

export function ExpenseFields({ form }: { form: FormApi<ExpenseDraft> }) {
  return (
    <>
      <Input label="Title" required testID="title" {...textInputProps(form.field('title'))} />
      <NumberInput
        label={`Amount (${CURRENCY.code})`}
        required
        min={SMALLEST_AMOUNT}
        max={LARGEST_AMOUNT}
        minFractionDigits={CURRENCY.fractionDigits}
        maxFractionDigits={CURRENCY.fractionDigits}
        testID="amount"
        {...numberInputProps(form.field('amount'))}
      />
      <Select
        label="Category"
        required
        options={CATEGORIES}
        testID="category"
        {...valueProps(form.field('category'))}
      />
      <Select label="Day" options={DAYS} testID="day" {...valueProps(form.field('day'))} />
      <MultiSelect
        label="Split between"
        required
        options={PEOPLE}
        testID="people"
        {...valueProps(form.field('people'))}
      />
      <TextArea label="Note" testID="note" {...textInputProps(form.field('note'))} />
    </>
  );
}
