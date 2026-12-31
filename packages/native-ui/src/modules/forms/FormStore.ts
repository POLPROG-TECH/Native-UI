import { announceOnIOS } from '../../utils/announce';
import { typedKeys } from '../../utils/typedKeys';
import { AsyncChecks } from './AsyncChecks';
import { firstInvalidField, hasErrors, isSameValue, onlyMessages, without } from './fieldRecords';
import {
  SUBMIT_RESULT,
  type FieldErrors,
  type FieldName,
  type FocusTarget,
  type FormErrors,
  type SubmitResult,
  type UseFormOptions,
} from './types';

const DEFAULT_ASYNC_DEBOUNCE_MS = 300;

export type FormStoreOptions<V extends object> = Omit<
  UseFormOptions<V>,
  'initialValues' | 'identity'
>;

export interface FormState<V extends object> {
  values: V;
  baseline: V;
  touched: Partial<Record<FieldName<V>, boolean>>;
  asyncErrors: FieldErrors<V>;
  submitErrors: FieldErrors<V>;
  formError: string | undefined;
  pending: ReadonlyArray<FieldName<V>>;
  isSubmitting: boolean;
  wasSubmitted: boolean;
  /** A new object is a new request to move the focus. */
  invalidField: { name: FieldName<V>; message: string } | null;
}

export interface FieldHandlers<T> {
  onChange: (value: T) => void;
  onBlur: () => void;
  ref: (target: FocusTarget | null) => void;
}

function initialState<V extends object>(values: V): FormState<V> {
  return {
    values,
    baseline: values,
    touched: {},
    asyncErrors: {},
    submitErrors: {},
    formError: undefined,
    pending: [],
    isSubmitting: false,
    wasSubmitted: false,
    invalidField: null,
  };
}

/**
 * Lives outside component state: a second tap can come before the next render,
 * and a late answer has to be matched with what it was for.
 */
export class FormStore<V extends object> {
  private state: FormState<V>;
  private readonly listeners = new Set<() => void>();
  private readonly handlers: { [K in FieldName<V>]?: FieldHandlers<V[K]> } = {};
  private readonly targets = new Map<FieldName<V>, FocusTarget>();
  private readonly checks: AsyncChecks<V>;
  /** A new object for each submit, so a late answer can be told apart. */
  private submission: object | null = null;

  constructor(
    initialValues: V,
    private options: FormStoreOptions<V>,
  ) {
    this.state = initialState(initialValues);
    this.checks = new AsyncChecks<V>({
      getValidators: () => this.options.asyncValidators,
      isReady: (name, values) => !this.options.validate?.(values)?.fieldErrors?.[name],
      onFinish: (name, message) =>
        this.update({ asyncErrors: { ...this.state.asyncErrors, [name]: message } }),
      onPendingChange: (pending) => this.update({ pending }),
    });
  }

  readonly configure = (options: FormStoreOptions<V>): void => {
    this.options = options;
  };

  readonly getState = (): FormState<V> => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly setValue = <K extends FieldName<V>>(name: K, value: V[K]): void => {
    if (name in this.state.values && Object.is(this.state.values[name], value)) {
      return;
    }

    const values: V = { ...this.state.values, [name]: value };

    this.update({ values, ...this.withoutErrorsOf(name) });
    this.checks.schedule(name, values, this.options.asyncDebounceMs ?? DEFAULT_ASYNC_DEBOUNCE_MS);
  };

  readonly removeField = (name: FieldName<V>): void => {
    const values = { ...this.state.values };

    Reflect.deleteProperty(values, name);
    this.checks.forget(name);
    Reflect.deleteProperty(this.handlers, name);
    this.targets.delete(name);
    this.update({
      values,
      touched: without<V, boolean>(this.state.touched, name),
      ...this.withoutErrorsOf(name),
    });
  };

  handlersOf<K extends FieldName<V>>(name: K): FieldHandlers<V[K]> {
    const known = this.handlers[name];

    if (known) {
      return known;
    }

    const created: FieldHandlers<V[K]> = {
      onChange: (value) => this.setValue(name, value),
      onBlur: () => this.touch(name),
      ref: (target) => this.setTarget(name, target),
    };

    this.handlers[name] = created;

    return created;
  }

  readonly reset = (values: V = this.state.baseline): void => {
    this.abandon();
    this.state = initialState(values);
    this.notify();
  };

  readonly abandon = (): void => {
    this.submission = null;
    this.checks.forgetAll();
    this.update({ isSubmitting: false });
  };

  readonly submit = async (): Promise<SubmitResult> => {
    const { validate, disabled } = this.options;
    const { values } = this.state;

    if (this.submission || disabled) {
      return SUBMIT_RESULT.ignored;
    }

    const errors = validate?.(values);

    this.update({ wasSubmitted: true, submitErrors: {}, formError: undefined });

    if (hasErrors(errors)) {
      this.pointAtFirstInvalid(onlyMessages(errors?.fieldErrors));

      return SUBMIT_RESULT.invalid;
    }

    return this.runSubmission(values);
  };

  readonly showInvalidField = ({ name, message }: { name: FieldName<V>; message: string }) => {
    const target = this.targets.get(name);

    if (target) {
      target.focus();

      return;
    }

    announceOnIOS(message);
  };

  private async runSubmission(values: V): Promise<SubmitResult> {
    const submission = {};

    this.submission = submission;
    this.update({ isSubmitting: true });

    try {
      return await this.send(values, submission);
    } finally {
      if (this.submission === submission) {
        this.submission = null;
        this.update({ isSubmitting: false });
      }
    }
  }

  private async send(values: V, submission: object): Promise<SubmitResult> {
    const { onSubmit, onSubmitError } = this.options;
    const isCancelled = () => this.submission !== submission;

    try {
      const answers = await this.checks.finishAll(values, typedKeys(values));

      if (!answers || isCancelled()) {
        return SUBMIT_RESULT.cancelled;
      }

      const asyncErrors = onlyMessages(answers);

      if (hasErrors({ fieldErrors: asyncErrors })) {
        this.pointAtFirstInvalid(asyncErrors);

        return SUBMIT_RESULT.invalid;
      }

      const errors = await onSubmit(values);

      return isCancelled() ? SUBMIT_RESULT.cancelled : this.settle(values, errors ?? {});
    } catch (error) {
      if (!onSubmitError) {
        throw error;
      }

      const errors = onSubmitError(error);

      return isCancelled() ? SUBMIT_RESULT.cancelled : this.fail(values, errors);
    }
  }

  private settle(values: V, errors: FormErrors<V>): SubmitResult {
    if (hasErrors(errors)) {
      return this.fail(values, errors);
    }

    this.update({ baseline: values, touched: {}, wasSubmitted: false });

    return SUBMIT_RESULT.submitted;
  }

  /** An error about a value that was edited in the meantime is not shown. */
  private fail(sent: V, errors: FormErrors<V>): SubmitResult {
    const submitErrors: FieldErrors<V> = {};
    const messages = onlyMessages(errors.fieldErrors);

    typedKeys(messages)
      .filter((name) => isSameValue(this.state.values[name], sent[name]))
      .forEach((name) => {
        submitErrors[name] = messages[name];
      });
    this.update({ submitErrors, formError: errors.formError });
    this.pointAtFirstInvalid(submitErrors);

    return SUBMIT_RESULT.failed;
  }

  private pointAtFirstInvalid(errors: FieldErrors<V>): void {
    const name = firstInvalidField(this.state.values, errors);
    const message = name && errors[name];

    if (name && message) {
      this.update({ invalidField: { name, message } });
    }
  }

  private touch(name: FieldName<V>): void {
    if (this.state.touched[name]) {
      return;
    }

    this.update({ touched: { ...this.state.touched, [name]: true } });
  }

  private setTarget(name: FieldName<V>, target: FocusTarget | null): void {
    if (target) {
      this.targets.set(name, target);

      return;
    }

    this.targets.delete(name);
  }

  private withoutErrorsOf(name: FieldName<V>) {
    return {
      asyncErrors: without<V, string>(this.state.asyncErrors, name),
      submitErrors: without<V, string>(this.state.submitErrors, name),
    };
  }

  private update(changes: Partial<FormState<V>>): void {
    this.state = { ...this.state, ...changes };
    this.notify();
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}
