import { useEffect, useState } from 'react';
import { loadStorybookIndex } from './storybookIndex';
import { buildUsageIndex, knownKeysOf } from '../tokens/tokenUsage';
import {
  LOAD_STATUS,
  type AsyncState,
  type StorybookDocsIndex,
  type TokenEntry,
  type UsageIndex,
} from '../searchTypes';

type Settled<T> =
  { status: typeof LOAD_STATUS.ready; data: T } | { status: typeof LOAD_STATUS.error };

export function readyData<T>(state: AsyncState<T>): T | null {
  return state.status === LOAD_STATUS.ready ? state.data : null;
}

export function useStorybookIndex(): AsyncState<StorybookDocsIndex> {
  const [settled, setSettled] = useState<Settled<StorybookDocsIndex> | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    loadStorybookIndex(controller.signal).then(
      (data) => setSettled({ status: LOAD_STATUS.ready, data }),
      () => {
        if (!controller.signal.aborted) {
          setSettled({ status: LOAD_STATUS.error });
        }
      },
    );

    return () => controller.abort();
  }, []);

  return settled ?? { status: LOAD_STATUS.loading };
}

export function useTokenUsage(
  enabled: boolean,
  index: StorybookDocsIndex | null,
  tokens: ReadonlyArray<TokenEntry>,
): AsyncState<UsageIndex> {
  const [settled, setSettled] = useState<Settled<UsageIndex> | null>(null);
  const canLoad = enabled && index !== null;

  useEffect(() => {
    if (!enabled || index === null) {
      return;
    }

    let active = true;

    /* A step of its own, so a malformed module lands in the error branch. */
    import('../tokens/tokenUsageSources')
      .then(({ loadUsageSources }) =>
        buildUsageIndex(index.components, loadUsageSources(), knownKeysOf(tokens)),
      )
      .then(
        (data) => {
          if (active) {
            setSettled({ status: LOAD_STATUS.ready, data });
          }
        },
        () => {
          if (active) {
            setSettled({ status: LOAD_STATUS.error });
          }
        },
      );

    return () => {
      active = false;
    };
  }, [enabled, index, tokens]);

  if (settled !== null) {
    return settled;
  }

  return { status: canLoad ? LOAD_STATUS.loading : LOAD_STATUS.idle };
}
