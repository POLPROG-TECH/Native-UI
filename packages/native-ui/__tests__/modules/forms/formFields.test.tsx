import { act, renderHook, screen, fireEvent } from '@testing-library/react';
import { AccessibilityInfo } from 'react-native';
import { Checkbox } from '../../../src/components/Checkbox';
import { Input } from '../../../src/components/Input';
import { SegmentedControl } from '../../../src/components/SegmentedControl';
import { Switch } from '../../../src/components/Switch';
import {
  checkboxProps,
  createFormContext,
  switchProps,
  textInputProps,
  useForm,
  valueProps,
} from '../../../src/modules/forms';
import { renderWithTheme } from '../../test-utils';

interface Settings {
  name: string;
  isPublic: boolean;
  hasAccepted: boolean;
  size: 'sm' | 'lg';
}

const INITIAL: Settings = { name: 'Ada', isPublic: false, hasAccepted: false, size: 'sm' };
const SIZES = [
  { value: 'sm' as const, label: 'Small' },
  { value: 'lg' as const, label: 'Large' },
];

const { FormProvider, useFormContext, useFormField } = createFormContext<Settings>();

function SettingsFields() {
  const form = useFormContext();

  return (
    <>
      <Input label="Name" {...textInputProps(useFormField('name'))} />
      <Switch label="Public" {...switchProps(useFormField('isPublic'))} />
      <Checkbox label="Accept" {...checkboxProps(useFormField('hasAccepted'))} />
      <SegmentedControl options={SIZES} {...valueProps(useFormField('size'))} />
      <button onClick={form.submit}>Save</button>
    </>
  );
}

function SettingsForm({ onSubmit }: { onSubmit: (values: Settings) => void }) {
  const form = useForm<Settings>({ initialValues: INITIAL, onSubmit });

  return (
    <FormProvider form={form}>
      <SettingsFields />
    </FormProvider>
  );
}

describe('form fields', () => {
  describe('GIVEN controls of different kinds in one form', () => {
    describe('WHEN each is changed and the form is submitted', () => {
      it('THEN onSubmit receives all the new values', async () => {
        const onSubmit = jest.fn();

        renderWithTheme(<SettingsForm onSubmit={onSubmit} />);
        fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Grace' } });
        fireEvent.click(screen.getByRole('switch', { name: 'Public' }));
        fireEvent.click(screen.getByRole('checkbox', { name: 'Accept' }));
        fireEvent.click(screen.getByText('Large'));
        await act(async () => {
          fireEvent.click(screen.getByText('Save'));
        });

        expect(onSubmit).toHaveBeenCalledWith({
          name: 'Grace',
          isPublic: true,
          hasAccepted: true,
          size: 'lg',
        });
      });
    });
  });

  describe('GIVEN a form hook outside its provider', () => {
    describe('WHEN it is rendered', () => {
      it('THEN it explains what is missing', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        expect(() => renderHook(() => useFormField('name'))).toThrow(/inside the FormProvider/);
        consoleError.mockRestore();
      });
    });
  });

  describe('GIVEN a list of rows with stable ids', () => {
    describe('WHEN the first row is removed', () => {
      it('THEN the second keeps its value and error, and the first is no longer sent', async () => {
        const onSubmit = jest.fn();
        const validate = (values: Record<string, string>) => ({
          fieldErrors: Object.fromEntries(
            Object.entries(values).map(([key, value]) => [key, value ? undefined : 'Required']),
          ),
        });
        const { result } = renderHook(() =>
          useForm<Record<string, string>>({ initialValues: { g1: 'Ada' }, validate, onSubmit }),
        );

        act(() => result.current.setValue('g2', ''));
        act(() => result.current.field('g2').onBlur());
        act(() => result.current.removeField('g1'));

        expect(result.current.values).toEqual({ g2: '' });
        expect(result.current.errors).toEqual({ g2: 'Required' });

        act(() => result.current.setValue('g2', 'Grace'));
        await act(() => result.current.submit());

        expect(onSubmit).toHaveBeenCalledWith({ g2: 'Grace' });
      });
    });
  });

  describe('GIVEN an invalid control that cannot take focus', () => {
    describe('WHEN the form is submitted', () => {
      it('THEN VoiceOver reads its error', async () => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
        const { result } = renderHook(() =>
          useForm({
            initialValues: { country: '' },
            validate: () => ({ fieldErrors: { country: 'Choose a country' } }),
            onSubmit: () => {},
          }),
        );

        await act(() => result.current.submit());

        expect(announce).toHaveBeenCalledWith('Choose a country');
        announce.mockRestore();
      });
    });
  });

  describe('GIVEN values that are dates and lists', () => {
    describe('WHEN they are replaced with equal copies', () => {
      it('THEN the form is not dirty', () => {
        const { result } = renderHook(() =>
          useForm({
            initialValues: { due: new Date(2027, 0, 1), tags: ['a', 'b'] },
            onSubmit: () => {},
          }),
        );

        act(() => result.current.setValue('due', new Date(2027, 0, 1)));
        act(() => result.current.setValue('tags', ['a', 'b']));

        expect(result.current.isDirty).toBe(false);

        act(() => result.current.setValue('tags', ['b']));

        expect(result.current.isDirty).toBe(true);
        expect(result.current.field('tags').isDirty).toBe(true);
        expect(result.current.field('due').isDirty).toBe(false);
      });
    });
  });
});
