import { createContext, useContext } from 'react';
import { POPOVER_PLACEMENT, type PopoverPlacement } from './types';

export interface PopoverSpot {
  /** The side of the trigger the card ended up on. */
  placement: PopoverPlacement;
  /** `false` until the card has a place. Nothing should move before that. */
  isPlaced: boolean;
}

export const PopoverSpotContext = createContext<PopoverSpot>({
  placement: POPOVER_PLACEMENT.bottom,
  isPlaced: false,
});

export function usePopoverSpot(): PopoverSpot {
  return useContext(PopoverSpotContext);
}
