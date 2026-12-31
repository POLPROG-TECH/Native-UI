import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { FormStore, type FormState } from './FormStore';
import { hasErrors, isSameRecord, isSameValue, onlyMessages } from './fieldRecords';
import { typedKeys } from '../../utils/typedKeys';
import type {
  FieldBinding,
  FieldErrors,
  FieldName,
  FormApi,
  FormErrors,
  UseFormOptions,
} from './types';

function useFormStore<V extends object>(options: UseFormOptions<V>): FormStore<V> {
  const { identity, initialValues } = options;
  const create = () => ({ identity, store: new FormStore<V>(initialValues, options) });
  const [entry, setEntry] = useState(create);
  const current = entry.identity === identity ? entry : create();

  if (current !== entry) {
    setEntry(current);
  }

  const { store } = current;

  /* Part of the commit: a tap on the submit button can come before a passive effect. */
  useLayoutEffect(() => store.configure(options));
  useEffect(() => store.abandon, [store]);

  return store;
}

/** After the render that shows the error, so that a screen reader reads it with the field. */
function useInvalidFieldFocus<V extends object>(store: FormStore<V>, state: FormState<V>): void {
  const { invalidField } = state;
  const shownRef = useRef<object | null>(null);

  useEffect(() => {
    if (!invalidField || shownRef.current === invalidField) {
      return;
    }

    shownRef.current = invalidField;
    store.showInvalidField(invalidField);
  }, [store, invalidField]);
}

function visibleErrors<V extends object>(
  state: FormState<V>,
  syncErrors: FieldErrors<V>,
): FieldErrors<V> {
  const visible: FieldErrors<V> = { ...state.asyncErrors, ...state.submitErrors };

  typedKeys(syncErrors)
    .filter((name) => state.wasSubmitted || state.touched[name])
    .forEach((name) => {
      visible[name] = syncErrors[name];
    });

  return onlyMessages(visible);
}

function bindField<V extends object, K extends FieldName<V>>(
  store: FormStore<V>,
  form: Pick<FormApi<V>, 'errors' | 'disabled'>,
  name: K,
): FieldBinding<V[K]> {
  const state = store.getState();

  return {
    name,
    value: state.values[name],
    ...store.handlersOf(name),
    error: form.errors[name],
    disabled: form.disabled,
    isTouched: Boolean(state.touched[name]),
    isDirty: !isSameValue(state.values[name], state.baseline[name]),
    isValidating: state.pending.includes(name),
  };
}

function describeForm<V extends object>(state: FormState<V>, problems: FormErrors<V> | undefined) {
  const errors = visibleErrors(state, onlyMessages(problems?.fieldErrors));
  const knownErrors = { fieldErrors: { ...state.asyncErrors, ...state.submitErrors } };

  return {
    values: state.values,
    errors,
    formError: state.formError ?? (state.wasSubmitted ? problems?.formError : undefined),
    isValid: !hasErrors(problems) && !hasErrors(knownErrors),
    isDirty: !isSameRecord(state.values, state.baseline),
    isSubmitting: state.isSubmitting,
    isValidating: state.pending.length > 0,
  };
}

/**
 * Values, validation and the submit lifecycle of a form. Works with every
 * control: connect one with `textInputProps`, `valueProps`, `switchProps` or
 * `checkboxProps`, or read the binding yourself. The component that calls the
 * hook renders on every change.
 *
 * @example
 * ```tsx
 * const form = useForm({
 *   initialValues: { email: '' },
 *   validate: ({ email }) => ({
 *     fieldErrors: { email: email ? undefined : 'Enter an email address' },
 *   }),
 *   onSubmit: ({ email }) => subscribe(email),
 * });
 *
 * <Input label="Email" {...textInputProps(form.field('email'))} />
 * <Button title="Subscribe" loading={form.isSubmitting} onPress={form.submit} />
 * ```
 */
export function useForm<V extends object>(options: UseFormOptions<V>): FormApi<V> {
  const { validate, disabled = false } = options;
  const store = useFormStore(options);
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState);
  const description = describeForm(state, validate?.(state.values));

  useInvalidFieldFocus(store, state);

  return {
    ...description,
    disabled,
    field: (name) => bindField(store, { errors: description.errors, disabled }, name),
    setValue: store.setValue,
    removeField: store.removeField,
    submit: store.submit,
    reset: store.reset,
  };
}
