import { useStaggeredArrival } from '../../hooks/useStaggeredArrival';
import { useTheme } from '../../theme';

/** The actions follow the sheet one after another. */
export function useItemArrival(index: number) {
  const { duration, components } = useTheme();
  const { itemShift, itemStaggerMs } = components.actionSheet;

  return useStaggeredArrival({
    order: index,
    shift: itemShift,
    staggerMs: itemStaggerMs,
    durationMs: duration.slow,
  });
}
