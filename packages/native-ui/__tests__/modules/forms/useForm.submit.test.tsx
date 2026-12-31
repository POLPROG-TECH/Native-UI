import { act, renderHook } from '@testing-library/react';
import { StrictMode, useLayoutEffect } from 'react';
import { SUBMIT_RESULT, useForm, type UseFormOptions } from '../../../src/modules/forms';
import { createDeferred } from './deferred';

interface Profile {
  email: string;
  name: string;
}

const EMPTY: Profile = { email: '', name: '' };
const FILLED: Profile = { email: 'ada@example.com', name: 'Ada' };

function validate({ email, name }: Profile) {
  return {
    fieldErrors: {
      email: email ? undefined : 'Enter an email',
      name: name ? undefined : 'Enter a name',
    },
  };
}

function renderForm(options: Partial<UseFormOptions<Profile>> = {}) {
  return renderHook(
    (props: Partial<UseFormOptions<Profile>>) =>
      useForm<Profile>({ initialValues: EMPTY, onSubmit: () => {}, ...props }),
    { initialProps: options },
  );
}

describe('useForm submit', () => {
  describe('GIVEN a form that gets a new onSubmit from each render', () => {
    describe('WHEN the button is pressed right after such a render', () => {
      it('THEN the newest one gets the values', async () => {
        const saveDraft = jest.fn();
        const publish = jest.fn();
        const { rerender } = renderHook(
          ({ onSubmit, isPressed }) => {
            const { submit } = useForm<Profile>({ initialValues: FILLED, onSubmit });

            /* Before the passive effects, like a tap that waited for the render. */
            useLayoutEffect(() => {
              if (isPressed) {
                void submit();
              }
            }, [isPressed, submit]);
          },
          { initialProps: { onSubmit: saveDraft, isPressed: false } },
        );

        await act(async () => rerender({ onSubmit: publish, isPressed: true }));

        expect(saveDraft).not.toHaveBeenCalled();
        expect(publish).toHaveBeenCalledWith(FILLED);
      });
    });
  });

  describe('GIVEN invalid values', () => {
    describe('WHEN the form is submitted', () => {
      it('THEN nothing is sent, every error shows and the first invalid field gets the focus', async () => {
        const onSubmit = jest.fn();
        const focusEmail = jest.fn();
        const focusName = jest.fn();
        const { result } = renderForm({ validate, onSubmit });

        act(() => {
          result.current.field('name').ref({ focus: focusName });
          result.current.field('email').ref({ focus: focusEmail });
        });

        const outcome = await act(() => result.current.submit());

        expect(outcome).toBe(SUBMIT_RESULT.invalid);
        expect(onSubmit).not.toHaveBeenCalled();
        expect(result.current.errors).toEqual({ email: 'Enter an email', name: 'Enter a name' });
        expect(focusEmail).toHaveBeenCalledTimes(1);
        expect(focusName).not.toHaveBeenCalled();
      });
    });

    describe('WHEN it is submitted twice in a row', () => {
      it('THEN the field gets the focus each time', async () => {
        const focus = jest.fn();
        const { result } = renderForm({ validate });

        act(() => result.current.field('email').ref({ focus }));
        await act(() => result.current.submit());
        await act(() => result.current.submit());

        expect(focus).toHaveBeenCalledTimes(2);
      });
    });

    describe('WHEN only one field was visited', () => {
      it('THEN only its error shows, although the form is not valid', () => {
        const { result } = renderForm({ validate });

        act(() => result.current.field('name').onBlur());

        expect(result.current.errors).toEqual({ name: 'Enter a name' });
        expect(result.current.isValid).toBe(false);
      });
    });

    describe('WHEN a visited field is left once more', () => {
      it('THEN the form does not render again', () => {
        const onRender = jest.fn();
        const { result } = renderHook(() => {
          onRender();

          return useForm<Profile>({ initialValues: EMPTY, validate, onSubmit: () => {} });
        });

        act(() => result.current.field('name').onBlur());
        onRender.mockClear();
        act(() => result.current.field('name').onBlur());

        expect(onRender).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a submit that is still running', () => {
    describe('WHEN submit is called again in the same frame', () => {
      it('THEN the values are sent once and the second call is ignored', async () => {
        const answer = createDeferred<void>();
        const onSubmit = jest.fn(() => answer.promise);
        const { result } = renderForm({ initialValues: FILLED, onSubmit });
        const { submit } = result.current;

        const [first, second] = await act(async () => {
          const calls = [submit(), submit()];

          answer.resolve();

          return Promise.all(calls);
        });

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(first).toBe(SUBMIT_RESULT.submitted);
        expect(second).toBe(SUBMIT_RESULT.ignored);
      });
    });

    describe('WHEN a value is edited before the answer comes', () => {
      it('THEN the snapshot is saved and the edit stays, unsaved', async () => {
        const answer = createDeferred<void>();
        const onSubmit = jest.fn(() => answer.promise);
        const { result } = renderForm({ initialValues: FILLED, onSubmit });

        let submission: Promise<unknown> = Promise.resolve();

        act(() => {
          submission = result.current.submit();
        });
        act(() => result.current.setValue('name', 'Ada L.'));
        await act(async () => {
          answer.resolve();
          await submission;
        });

        expect(onSubmit).toHaveBeenCalledWith(FILLED);
        expect(result.current.values.name).toBe('Ada L.');
        expect(result.current.isDirty).toBe(true);
        expect(result.current.isSubmitting).toBe(false);
      });
    });

    describe('WHEN the form is reset', () => {
      it('THEN the late answer changes nothing', async () => {
        const answer = createDeferred<{ formError: string }>();
        const { result } = renderForm({ onSubmit: () => answer.promise });

        let submission: Promise<unknown> = Promise.resolve();

        act(() => result.current.setValue('name', 'Ada'));
        act(() => {
          submission = result.current.submit();
        });
        act(() => result.current.reset());

        const outcome = await act(async () => {
          answer.resolve({ formError: 'Rejected' });

          return submission;
        });

        expect(outcome).toBe(SUBMIT_RESULT.cancelled);
        expect(result.current.values).toEqual(EMPTY);
        expect(result.current.formError).toBeUndefined();
      });
    });

    describe('WHEN the form starts to edit another record', () => {
      it('THEN the new record is shown and the old answer does not touch it', async () => {
        const answer = createDeferred<{ formError: string }>();
        const onSubmit = () => answer.promise;
        const { result, rerender } = renderForm({ identity: 'a', initialValues: FILLED, onSubmit });

        let submission: Promise<unknown> = Promise.resolve();

        act(() => {
          submission = result.current.submit();
        });
        rerender({ identity: 'b', initialValues: { email: 'b@example.com', name: 'B' }, onSubmit });

        const outcome = await act(async () => {
          answer.resolve({ formError: 'Rejected' });

          return submission;
        });

        expect(outcome).toBe(SUBMIT_RESULT.cancelled);
        expect(result.current.values.name).toBe('B');
        expect(result.current.isSubmitting).toBe(false);
        expect(result.current.formError).toBeUndefined();
      });
    });
  });

  describe('GIVEN a server that rejects the values', () => {
    describe('WHEN it names a field', () => {
      it('THEN the values stay, the field shows the message, and editing it clears the message', async () => {
        const onSubmit = () => ({ fieldErrors: { email: 'Already used' } });
        const { result } = renderForm({ initialValues: FILLED, onSubmit });

        const outcome = await act(() => result.current.submit());

        expect(outcome).toBe(SUBMIT_RESULT.failed);
        expect(result.current.values).toEqual(FILLED);
        expect(result.current.errors).toEqual({ email: 'Already used' });

        act(() => result.current.setValue('email', 'new@example.com'));

        expect(result.current.errors).toEqual({});
      });
    });

    describe('WHEN the control reports the value that was rejected', () => {
      it('THEN the message stays, because nothing was corrected', async () => {
        const onSubmit = () => ({ fieldErrors: { email: 'Already used' } });
        const { result } = renderForm({ initialValues: FILLED, onSubmit });

        await act(() => result.current.submit());
        act(() => result.current.setValue('email', FILLED.email));

        expect(result.current.errors).toEqual({ email: 'Already used' });
      });
    });

    describe('WHEN the request throws and is then repeated', () => {
      it('THEN the first ends with an explanation and the second is sent', async () => {
        const onSubmit = jest
          .fn<Promise<void>, [Profile]>()
          .mockRejectedValueOnce(new Error('offline'))
          .mockResolvedValueOnce();
        const onSubmitError = () => ({ formError: 'No connection' });
        const { result } = renderForm({ initialValues: FILLED, onSubmit, onSubmitError });

        const first = await act(() => result.current.submit());

        expect(first).toBe(SUBMIT_RESULT.failed);
        expect(result.current.formError).toBe('No connection');
        expect(result.current.values).toEqual(FILLED);

        const second = await act(() => result.current.submit());

        expect(second).toBe(SUBMIT_RESULT.submitted);
        expect(result.current.formError).toBeUndefined();
        expect(onSubmit).toHaveBeenCalledTimes(2);
      });
    });

    describe('WHEN the request throws and nothing explains it', () => {
      it('THEN submit rejects with the original error and the form can be used again', async () => {
        const failure = new Error('offline');
        const { result } = renderForm({
          initialValues: FILLED,
          onSubmit: () => Promise.reject(failure),
        });

        await act(() => expect(result.current.submit()).rejects.toBe(failure));

        expect(result.current.isSubmitting).toBe(false);
      });
    });
  });

  describe('GIVEN a form that was saved', () => {
    describe('WHEN it is edited and reset', () => {
      it('THEN it goes back to what was saved, not to the first values', async () => {
        const { result } = renderForm({ validate });

        act(() => result.current.setValue('email', FILLED.email));
        act(() => result.current.setValue('name', FILLED.name));
        await act(() => result.current.submit());

        expect(result.current.isDirty).toBe(false);

        act(() => result.current.setValue('name', ''));
        act(() => result.current.reset());

        expect(result.current.values).toEqual(FILLED);
      });
    });
  });

  describe('GIVEN a disabled form', () => {
    describe('WHEN it is submitted', () => {
      it('THEN nothing is sent and the fields say that they are disabled', async () => {
        const onSubmit = jest.fn();
        const { result } = renderForm({ initialValues: FILLED, onSubmit, disabled: true });

        const outcome = await act(() => result.current.submit());

        expect(outcome).toBe(SUBMIT_RESULT.ignored);
        expect(onSubmit).not.toHaveBeenCalled();
        expect(result.current.field('name').disabled).toBe(true);
      });
    });
  });

  describe('GIVEN Strict Mode, which mounts everything twice', () => {
    describe('WHEN the form is filled in and submitted', () => {
      it('THEN it works like any other form', async () => {
        const onSubmit = jest.fn();
        const { result } = renderHook(
          () => useForm<Profile>({ initialValues: EMPTY, validate, onSubmit }),
          { wrapper: StrictMode },
        );

        act(() => result.current.setValue('email', FILLED.email));
        act(() => result.current.setValue('name', FILLED.name));

        const outcome = await act(() => result.current.submit());

        expect(outcome).toBe(SUBMIT_RESULT.submitted);
        expect(onSubmit).toHaveBeenCalledTimes(1);
      });
    });
  });
});
