import { act, renderHook } from '@testing-library/react';
import { SUBMIT_RESULT, useForm, type UseFormOptions } from '../../../src/modules/forms';
import { withDevAsync } from '../../shared/withDev';
import { createDeferred, type Deferred } from './deferred';

interface Account {
  handle: string;
}

const PAUSE_MS = 300;

function createHandleCheck() {
  const answers = new Map<string, Deferred<string | undefined>>();
  const signals = new Map<string, AbortSignal>();
  const check = jest.fn((value: string, { signal }: { signal: AbortSignal }) => {
    const answer = createDeferred<string | undefined>();

    answers.set(value, answer);
    signals.set(value, signal);

    return answer.promise;
  });
  const answer = (value: string, message?: string) =>
    act(async () => answers.get(value)?.resolve(message));

  return { check, answer, answers, signals };
}

function renderAccountForm(options: Partial<UseFormOptions<Account>>) {
  return renderHook(() =>
    useForm<Account>({ initialValues: { handle: '' }, onSubmit: () => {}, ...options }),
  );
}

function pause() {
  act(() => {
    jest.advanceTimersByTime(PAUSE_MS);
  });
}

describe('useForm async validation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a field that is checked on a server', () => {
    describe('WHEN B is typed after A and B is answered first', () => {
      it('THEN only the answer for B decides, whatever A says later', async () => {
        const { check, answer, signals } = createHandleCheck();
        const { result } = renderAccountForm({ asyncValidators: { handle: check } });

        act(() => result.current.setValue('handle', 'a'));
        pause();
        act(() => result.current.setValue('handle', 'b'));
        pause();

        await answer('b');
        await answer('a', 'Taken');

        expect(signals.get('a')?.aborted).toBe(true);
        expect(result.current.errors).toEqual({});
        expect(result.current.isValidating).toBe(false);
      });
    });

    describe('WHEN several letters are typed without a pause', () => {
      it('THEN only the last value is checked', () => {
        const { check } = createHandleCheck();
        const { result } = renderAccountForm({ asyncValidators: { handle: check } });

        ['a', 'ad', 'ada'].forEach((value) => act(() => result.current.setValue('handle', value)));
        pause();

        expect(check).toHaveBeenCalledTimes(1);
        expect(check.mock.calls[0]?.[0]).toBe('ada');
      });
    });

    describe('WHEN the value fails the sync check', () => {
      it('THEN the server is not asked', () => {
        const { check } = createHandleCheck();
        const { result } = renderAccountForm({
          asyncValidators: { handle: check },
          validate: () => ({ fieldErrors: { handle: 'Too short' } }),
        });

        act(() => result.current.setValue('handle', 'a'));
        pause();

        expect(check).not.toHaveBeenCalled();
        expect(result.current.isValidating).toBe(false);
      });
    });

    describe('WHEN the form is reset during a check', () => {
      it('THEN the late answer shows no error', async () => {
        const { check, answer } = createHandleCheck();
        const { result } = renderAccountForm({ asyncValidators: { handle: check } });

        act(() => result.current.setValue('handle', 'a'));
        pause();
        act(() => result.current.reset());
        await answer('a', 'Taken');

        expect(result.current.errors).toEqual({});
      });
    });

    describe('WHEN the screen is closed during a check', () => {
      it('THEN the request is told to stop', () => {
        const { check, signals } = createHandleCheck();
        const { result, unmount } = renderAccountForm({ asyncValidators: { handle: check } });

        act(() => result.current.setValue('handle', 'a'));
        pause();
        unmount();

        expect(signals.get('a')?.aborted).toBe(true);
      });
    });

    describe('WHEN the form is submitted before the pause ends', () => {
      it('THEN the value is checked at once and an error stops the submit', async () => {
        const { check, answer } = createHandleCheck();
        const onSubmit = jest.fn();
        const { result } = renderAccountForm({ asyncValidators: { handle: check }, onSubmit });

        let submission: Promise<unknown> = Promise.resolve();

        act(() => result.current.setValue('handle', 'a'));
        act(() => {
          submission = result.current.submit();
        });
        await answer('a', 'Taken');

        expect(await submission).toBe(SUBMIT_RESULT.invalid);
        expect(result.current.errors).toEqual({ handle: 'Taken' });
        expect(onSubmit).not.toHaveBeenCalled();
      });
    });

    describe('WHEN a value that was already accepted is submitted', () => {
      it('THEN the server is not asked again', async () => {
        const { check, answer } = createHandleCheck();
        const { result } = renderAccountForm({ asyncValidators: { handle: check } });

        act(() => result.current.setValue('handle', 'a'));
        pause();
        await answer('a');
        await act(() => result.current.submit());

        expect(check).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the check itself fails', () => {
      it('THEN it shows no false error, warns the developer, and runs again on submit', async () => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
        const check = jest
          .fn<Promise<string | undefined>, [string]>()
          .mockRejectedValueOnce(new Error('offline'))
          .mockResolvedValueOnce(undefined);
        const { result } = renderAccountForm({ asyncValidators: { handle: check } });

        act(() => result.current.setValue('handle', 'a'));
        await withDevAsync(() => act(() => jest.advanceTimersByTimeAsync(PAUSE_MS)));

        expect(result.current.errors).toEqual({});
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('offline'));

        const outcome = await act(() => result.current.submit());

        expect(outcome).toBe(SUBMIT_RESULT.submitted);
        expect(check).toHaveBeenCalledTimes(2);
        warn.mockRestore();
      });
    });
  });
});
