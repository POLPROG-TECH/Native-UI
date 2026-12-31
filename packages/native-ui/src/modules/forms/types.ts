/** Names of the fields of a form: the keys of its values. */
export type FieldName<V extends object> = Extract<keyof V, string>;

/** Fields that may be left out of the values, so they can be removed again. */
export type RemovableFieldName<V extends object> = {
  [K in FieldName<V>]-?: Record<never, never> extends Pick<V, K> ? K : never;
}[FieldName<V>];

/** Messages by field. A field without a message is valid. */
export type FieldErrors<V extends object> = Partial<Record<FieldName<V>, string>>;

/** What is wrong with the form: with single fields, with the whole, or both. */
export interface FormErrors<V extends object> {
  fieldErrors?: FieldErrors<V>;
  formError?: string;
}

/** Checks the values together, without waiting for anything. */
export type FormValidator<V extends object> = (values: V) => FormErrors<V> | undefined;

export interface AsyncValidatorContext<V extends object> {
  values: V;
  /** Aborted as soon as the answer is no longer needed. Pass it to `fetch`. */
  signal: AbortSignal;
}

/**
 * Checks one value elsewhere, e.g. on a server. Resolves with the message, or
 * nothing. It runs again only when its own field changes, not the other values.
 */
export type AsyncValidator<V extends object, K extends FieldName<V>> = (
  value: V[K],
  context: AsyncValidatorContext<V>,
) => Promise<string | undefined>;

export type AsyncValidators<V extends object> = {
  [K in FieldName<V>]?: AsyncValidator<V, K>;
};

/** How a call of `submit()` ended. */
export const SUBMIT_RESULT = {
  /** `onSubmit` accepted the values. */
  submitted: 'submitted',
  /** Validation failed, `onSubmit` did not run. */
  invalid: 'invalid',
  /** `onSubmit` returned errors, or threw and `onSubmitError` explained it. */
  failed: 'failed',
  /** The form is disabled or an earlier submit is still running. */
  ignored: 'ignored',
  /**
   * The form was reset, replaced or unmounted before the answer came, or a
   * field was edited during its async check, in which case nothing was sent.
   */
  cancelled: 'cancelled',
} as const;

export type SubmitResult = (typeof SUBMIT_RESULT)[keyof typeof SUBMIT_RESULT];

export interface UseFormOptions<V extends object> {
  /**
   * First values, read once like the argument of `useState`. List the fields in
   * the order they appear on the screen: a failed submit focuses the first
   * invalid one.
   */
  initialValues: V;
  /**
   * What the form edits, e.g. the id of a record. A new identity starts a new
   * form with the current `initialValues`.
   */
  identity?: string | number;
  validate?: FormValidator<V>;
  asyncValidators?: AsyncValidators<V>;
  /** Pause in typing before an async check starts. @default 300 */
  asyncDebounceMs?: number;
  /** Receives the validated values. Return errors to reject them. */
  onSubmit: (values: V) => FormErrors<V> | void | Promise<FormErrors<V> | void>;
  /**
   * Explains an error thrown by `onSubmit` or by an async check during submit.
   * Without it `submit()` rejects with that error.
   */
  onSubmitError?: (error: unknown) => FormErrors<V>;
  /** Disables every field and `submit`. @default false */
  disabled?: boolean;
}

/** Anything a form can move the focus to, such as a `TextInput`. */
export interface FocusTarget {
  focus: () => void;
}

/** One field, ready to be connected to a control. */
export interface FieldBinding<T> {
  name: string;
  value: T;
  onChange: (value: T) => void;
  /** Marks the field as visited, so its error may be shown. */
  onBlur: () => void;
  /** Lets a failed submit focus the control. */
  ref: (target: FocusTarget | null) => void;
  error: string | undefined;
  disabled: boolean;
  isTouched: boolean;
  isDirty: boolean;
  /** An async check is waiting or running. */
  isValidating: boolean;
}

export interface FormApi<V extends object> {
  values: V;
  /** Errors the user should see now. */
  errors: FieldErrors<V>;
  formError: string | undefined;
  /** The current values pass the sync check and no known error is left. */
  isValid: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
  isValidating: boolean;
  disabled: boolean;
  field: <K extends FieldName<V>>(name: K) => FieldBinding<V[K]>;
  /** Also adds a field that has no value yet. */
  setValue: <K extends FieldName<V>>(name: K, value: V[K]) => void;
  /** Removes the value, error and pending check of an optional field. */
  removeField: (name: RemovableFieldName<V>) => void;
  /** Safe to pass to `onPress`. */
  submit: () => Promise<SubmitResult>;
  /** Back to the last submitted or first values, or to the given ones. */
  reset: (values?: V) => void;
}
