import { devWarn } from '../../utils/devWarn';
import { stopTimer } from '../../utils/stopTimer';
import type { AsyncValidators, FieldErrors, FieldName } from './types';

interface Check {
  controller: AbortController;
  timer?: ReturnType<typeof setTimeout>;
}

interface CheckAnswer {
  message: string | undefined;
}

interface AsyncChecksHost<V extends object> {
  getValidators: () => AsyncValidators<V> | undefined;
  isReady: (name: FieldName<V>, values: V) => boolean;
  onFinish: (name: FieldName<V>, message: string | undefined) => void;
  onPendingChange: (pending: ReadonlyArray<FieldName<V>>) => void;
}

/**
 * Each field has at most one check, and one that was replaced can never report:
 * when B is typed after A, only the answer for B counts, whichever arrives
 * first.
 */
export class AsyncChecks<V extends object> {
  private readonly pending = new Map<FieldName<V>, Check>();
  private readonly finished = new Map<FieldName<V>, string | undefined>();

  constructor(private readonly host: AsyncChecksHost<V>) {}

  schedule(name: FieldName<V>, values: V, delayMs: number): void {
    this.forget(name);

    if (!this.host.getValidators()?.[name]) {
      return;
    }

    const check: Check = { controller: new AbortController() };

    check.timer = setTimeout(() => this.runInBackground(name, values, check), delayMs);
    this.start(name, check);
  }

  /** `null` when a check was dropped meanwhile: nothing is known about the values then. */
  async finishAll(values: V, names: ReadonlyArray<FieldName<V>>): Promise<FieldErrors<V> | null> {
    const validators = this.host.getValidators();
    const checked = names.filter((name) => validators?.[name]);
    const answers = await Promise.all(checked.map((name) => this.answerFor(name, values)));

    if (answers.includes(null)) {
      return null;
    }

    const errors: FieldErrors<V> = {};

    checked.forEach((name, index) => {
      errors[name] = answers[index]?.message;
    });

    return errors;
  }

  forget(name: FieldName<V>): void {
    this.finished.delete(name);
    this.stop(name);
  }

  forgetAll(): void {
    this.finished.clear();
    [...this.pending.keys()].forEach((name) => this.stop(name));
  }

  /** After a failure the value stays unchecked, so submit asks again. */
  private runInBackground(name: FieldName<V>, values: V, check: Check): void {
    if (!this.host.isReady(name, values)) {
      this.end(name, check);

      return;
    }

    this.run(name, values, check).catch((error: unknown) =>
      devWarn(`The async check of "${name}" failed and will run again on submit: ${String(error)}`),
    );
  }

  private async answerFor(name: FieldName<V>, values: V): Promise<CheckAnswer | null> {
    if (this.finished.has(name)) {
      return { message: this.finished.get(name) };
    }

    const check: Check = { controller: new AbortController() };

    this.stop(name);
    this.start(name, check);

    return this.run(name, values, check);
  }

  private async run(name: FieldName<V>, values: V, check: Check): Promise<CheckAnswer | null> {
    const { signal } = check.controller;
    const validator = this.host.getValidators()?.[name];

    try {
      const message = await validator?.(values[name], { values, signal });

      if (signal.aborted) {
        return null;
      }

      this.finished.set(name, message);
      this.host.onFinish(name, message);

      return { message };
    } catch (error) {
      if (signal.aborted) {
        return null;
      }

      throw error;
    } finally {
      this.end(name, check);
    }
  }

  private start(name: FieldName<V>, check: Check): void {
    this.pending.set(name, check);
    this.host.onPendingChange([...this.pending.keys()]);
  }

  private stop(name: FieldName<V>): void {
    const check = this.pending.get(name);

    if (!check) {
      return;
    }

    stopTimer(check.timer);
    check.controller.abort();
    this.end(name, check);
  }

  private end(name: FieldName<V>, check: Check): void {
    if (this.pending.get(name) !== check) {
      return;
    }

    this.pending.delete(name);
    this.host.onPendingChange([...this.pending.keys()]);
  }
}
