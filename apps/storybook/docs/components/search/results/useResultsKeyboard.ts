import { useCallback, type KeyboardEvent, type RefObject } from 'react';

export const RESULT_LINK_ATTRIBUTE = 'data-search-result';
export const RESULT_ROW_ATTRIBUTE = 'data-result-row';

const KEY = {
  enter: 'Enter',
  escape: 'Escape',
  arrowDown: 'ArrowDown',
  arrowUp: 'ArrowUp',
} as const;

const STEP_BY_KEY: Partial<Record<string, number>> = { [KEY.arrowDown]: 1, [KEY.arrowUp]: -1 };

function resultLinks(container: HTMLElement | null): HTMLElement[] {
  if (container === null) {
    return [];
  }

  return Array.from(container.querySelectorAll<HTMLElement>(`[${RESULT_LINK_ATTRIBUTE}]`));
}

function rowIndexOf(links: ReadonlyArray<HTMLElement>, target: EventTarget): number {
  if (!(target instanceof Node)) {
    return -1;
  }

  return links.findIndex((link) => link.closest(`[${RESULT_ROW_ATTRIBUTE}]`)?.contains(target));
}

interface ResultsKeyboardOptions {
  fieldRef: RefObject<HTMLInputElement | null>;
  resultsRef: RefObject<HTMLElement | null>;
  onClear: () => void;
}

export interface ResultsKeyboard {
  onFieldKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  onResultsKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

/**
 * Real focus moves between the links, so a screen reader announces each one and
 * Enter opens it natively.
 */
export function useResultsKeyboard({
  fieldRef,
  resultsRef,
  onClear,
}: ResultsKeyboardOptions): ResultsKeyboard {
  const onFieldKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      const first = resultLinks(resultsRef.current)[0];

      if (event.key === KEY.escape) {
        event.preventDefault();
        onClear();

        return;
      }

      if (first === undefined || (event.key !== KEY.arrowDown && event.key !== KEY.enter)) {
        return;
      }

      event.preventDefault();

      if (event.key === KEY.enter) {
        first.click();

        return;
      }

      first.focus();
    },
    [resultsRef, onClear],
  );

  const onResultsKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      const step = STEP_BY_KEY[event.key];

      if (event.key === KEY.escape) {
        event.preventDefault();
        fieldRef.current?.focus();

        return;
      }

      if (step === undefined) {
        return;
      }

      event.preventDefault();
      moveFocus(
        { links: resultLinks(resultsRef.current), field: fieldRef.current },
        event.target,
        step,
      );
    },
    [fieldRef, resultsRef],
  );

  return { onFieldKeyDown, onResultsKeyDown };
}

interface FocusStops {
  links: ReadonlyArray<HTMLElement>;
  field: HTMLInputElement | null;
}

function moveFocus({ links, field }: FocusStops, target: EventTarget, step: number): void {
  const next = rowIndexOf(links, target) + step;

  if (next < 0) {
    field?.focus();

    return;
  }

  links[Math.min(next, links.length - 1)]?.focus();
}
