import { createContext, useContext, type ReactNode } from 'react';
import type { FieldBinding, FieldName, FormApi } from './types';

export interface FormProviderProps<V extends object> {
  /** The result of `useForm`. */
  form: FormApi<V>;
  children: ReactNode;
}

export interface FormContext<V extends object> {
  FormProvider: (props: FormProviderProps<V>) => ReactNode;
  /** The form of the nearest `FormProvider`. */
  useFormContext: () => FormApi<V>;
  /** One field of that form; its name and value are typed. */
  useFormField: <K extends FieldName<V>>(name: K) => FieldBinding<V[K]>;
}

/**
 * Shares a form with components deeper in the screen. Call it once per form,
 * outside components: the values type given here is the one the hooks return,
 * which a single global provider could not know.
 *
 * @example
 * ```tsx
 * const { FormProvider, useFormField } = createFormContext<Profile>();
 *
 * function EmailField() {
 *   return <Input label="Email" {...textInputProps(useFormField('email'))} />;
 * }
 * ```
 */
export function createFormContext<V extends object>(): FormContext<V> {
  const Context = createContext<FormApi<V> | null>(null);

  function FormProvider({ form, children }: FormProviderProps<V>) {
    return <Context.Provider value={form}>{children}</Context.Provider>;
  }

  function useFormContext(): FormApi<V> {
    const form = useContext(Context);

    if (!form) {
      throw new Error('[native-ui] Form hooks must be used inside the FormProvider of their form.');
    }

    return form;
  }

  function useFormField<K extends FieldName<V>>(name: K): FieldBinding<V[K]> {
    return useFormContext().field(name);
  }

  return { FormProvider, useFormContext, useFormField };
}
