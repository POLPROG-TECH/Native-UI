import { isSameList } from '../../utils/isSameList';

export function resetKeysChanged(
  prev: ReadonlyArray<unknown> | undefined,
  next: ReadonlyArray<unknown> | undefined,
): boolean {
  return !isSameList(prev ?? [], next ?? []);
}
