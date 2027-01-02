import { useCallback } from 'react';
import { useDialogOpen } from './useDialogOpen';

/** A dialog on its way out still takes taps and keys, which must not choose anything again. */
export function useWhileDialogOpen<Choice>(
  choose: (choice: Choice) => void,
): (choice: Choice) => void {
  const isOpen = useDialogOpen();

  return useCallback(
    (choice: Choice) => {
      if (isOpen) {
        choose(choice);
      }
    },
    [isOpen, choose],
  );
}
