import { isSameList } from '../../utils/isSameList';
import { typedKeys } from '../../utils/typedKeys';
import type { FieldErrors, FieldName, FormErrors } from './types';

type FieldRecord<V extends object, T> = Partial<Record<FieldName<V>, T>>;

export function without<V extends object, T>(
  record: FieldRecord<V, T>,
  name: FieldName<V>,
): FieldRecord<V, T> {
  if (record[name] === undefined) {
    return record;
  }

  const copy = { ...record };

  Reflect.deleteProperty(copy, name);

  return copy;
}

export function onlyMessages<V extends object>(errors: FieldErrors<V> | undefined): FieldErrors<V> {
  const messages: FieldErrors<V> = {};

  typedKeys(errors ?? messages).forEach((name) => {
    const message = errors?.[name];

    if (message) {
      messages[name] = message;
    }
  });

  return messages;
}

export function hasErrors<V extends object>(errors: FormErrors<V> | undefined): boolean {
  return Boolean(errors?.formError) || typedKeys(onlyMessages(errors?.fieldErrors)).length > 0;
}

export function firstInvalidField<V extends object>(
  values: V,
  errors: FieldErrors<V>,
): FieldName<V> | undefined {
  return [...typedKeys(values), ...typedKeys(errors)].find((name) => Boolean(errors[name]));
}

export function isSameValue(a: unknown, b: unknown): boolean {
  if (a instanceof Date && b instanceof Date) {
    return Object.is(a.getTime(), b.getTime());
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    return isSameList(a, b);
  }

  return Object.is(a, b);
}

export function isSameRecord<V extends object>(a: V, b: V): boolean {
  const names = new Set([...typedKeys(a), ...typedKeys(b)]);

  return [...names].every((name) => isSameValue(a[name], b[name]));
}
