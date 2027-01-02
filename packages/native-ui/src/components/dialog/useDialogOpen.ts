import { createContext, useContext } from 'react';

export const DialogOpenContext = createContext(true);

/** `false` while the dialog is on its way out. */
export function useDialogOpen(): boolean {
  return useContext(DialogOpenContext);
}
