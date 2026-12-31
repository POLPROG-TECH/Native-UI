import { act, renderHook } from '@testing-library/react';
import { SUBMIT_RESULT, useForm } from '../../../src/modules/forms';
import { withDevAsync } from '../../shared/withDev';
import { createDeferred } from './deferred';

interface Account {
  handle: string;
}

type Validator = (value: string, context: { signal: AbortSignal }) => Promise<string | undefined>;

const PAUSE_MS = 300;

const requestUntilAborted: Validator = (_value, { signal }) =>
  new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('AbortError')));
  });

function renderAccountForm(handle: Validator) {
  const onSubmit = jest.fn();
  const onSubmitError = jest.fn(() => ({ formError: 'Saving failed' }));
  const view = renderHook(() =>
    useForm<Account>({
      initialValues: { handle: 'ada' },
      asyncValidators: { handle },
      onSubmit,
      onSubmitError,
    }),
  );

  return { ...view, onSubmit, onSubmitError };
}

type RenderedForm = ReturnType<typeof renderAccountForm>;

const INTERRUPTIONS: [string, (form: RenderedForm) => void][] = [
  ['the field is edited', ({ result }) => result.current.setValue('handle', 'bob')],
  ['the form is reset', ({ result }) => result.current.reset()],
  ['the screen is closed', ({ unmount }) => unmount()],
];

describe('useForm when a check is no longer needed', () => {
  describe('GIVEN a submit that waits for a request', () => {
    describe.each(INTERRUPTIONS)('WHEN %s and the request is aborted', (_name, interrupt) => {
      it('THEN the submit is cancelled, which is not a failure to save', async () => {
        const form = renderAccountForm(requestUntilAborted);

        let submission: Promise<unknown> = Promise.resolve();

        act(() => {
          submission = form.result.current.submit();
        });

        const outcome = await act(async () => {
          interrupt(form);

          return submission;
        });

        expect(outcome).toBe(SUBMIT_RESULT.cancelled);
        expect(form.onSubmit).not.toHaveBeenCalled();
        expect(form.onSubmitError).not.toHaveBeenCalled();
        expect(form.result.current.formError).toBeUndefined();
      });
    });

    describe('WHEN the field is edited and the old answer comes anyway', () => {
      it('THEN the submit is cancelled, without the focus or an error of the old value', async () => {
        const answer = createDeferred<string | undefined>();
        const { result, onSubmit } = renderAccountForm(() => answer.promise);
        const focus = jest.fn();

        let submission: Promise<unknown> = Promise.resolve();

        act(() => {
          result.current.field('handle').ref({ focus });
          submission = result.current.submit();
        });
        act(() => result.current.setValue('handle', 'bob'));

        const outcome = await act(async () => {
          answer.resolve('Taken');

          return submission;
        });

        expect(outcome).toBe(SUBMIT_RESULT.cancelled);
        expect(onSubmit).not.toHaveBeenCalled();
        expect(focus).not.toHaveBeenCalled();
        expect(result.current.errors).toEqual({});
        expect(result.current.isSubmitting).toBe(false);
      });
    });
  });

  describe('GIVEN a check that runs while the user types', () => {
    describe('WHEN the next letter aborts its request', () => {
      it('THEN the developer sees no warning about a failed check', async () => {
        jest.useFakeTimers();

        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
        const { result } = renderAccountForm(requestUntilAborted);

        await withDevAsync(async () => {
          act(() => result.current.setValue('handle', 'b'));
          await act(() => jest.advanceTimersByTimeAsync(PAUSE_MS));
          await act(async () => result.current.setValue('handle', 'bo'));
        });

        expect(warn).not.toHaveBeenCalled();
        warn.mockRestore();
        jest.useRealTimers();
      });
    });
  });
});
