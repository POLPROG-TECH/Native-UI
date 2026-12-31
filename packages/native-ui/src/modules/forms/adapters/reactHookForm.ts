import type { FieldBinding, FocusTarget } from '../types';

/**
 * What `Controller` and `useController` of React Hook Form 7 provide. Described
 * by shape, so the library is not a dependency of this package.
 */
export interface ControllerLike<T> {
  field: {
    name: string;
    value: T;
    onChange: (value: T) => void;
    onBlur: () => void;
    ref: (target: FocusTarget | null) => void;
    disabled?: boolean | undefined;
  };
  fieldState: {
    error?: { message?: string | undefined } | undefined;
    isTouched: boolean;
    isDirty: boolean;
    isValidating: boolean;
  };
}

/**
 * Turns a React Hook Form controller into a field binding, so the same helpers
 * connect it with a control.
 *
 * @example
 * ```tsx
 * <Controller
 *   control={control}
 *   name="email"
 *   render={(controller) => (
 *     <Input label="Email" {...textInputProps(fromController(controller))} />
 *   )}
 * />
 * ```
 */
export function fromController<T>({ field, fieldState }: ControllerLike<T>): FieldBinding<T> {
  return {
    name: field.name,
    value: field.value,
    onChange: field.onChange,
    onBlur: field.onBlur,
    ref: field.ref,
    error: fieldState.error?.message,
    disabled: field.disabled ?? false,
    isTouched: fieldState.isTouched,
    isDirty: fieldState.isDirty,
    isValidating: fieldState.isValidating,
  };
}
