import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDialogOpen } from '../dialog/useDialogOpen';
import { resolveSnapHeights, warnAboutOrder, type SheetSnapPoint } from './snapPoints';

export interface SnapProps {
  snapPoints?: ReadonlyArray<SheetSnapPoint>;
  snapIndex?: number;
  defaultSnapIndex?: number;
  onSnapChange?: (index: number) => void;
}

export interface SnapState {
  /** `undefined` for a sheet that is as high as its content. */
  heights: ReadonlyArray<number> | undefined;
  index: number;
  /** The snap point of the last drag, a new object every time. */
  release: { index: number } | undefined;
  isOpen: boolean;
  choose: (index: number) => void;
  /** Goes to the next snap point, and from the highest one back to the lowest. */
  next: () => void;
}

function useSnapHeights(snapPoints: SnapProps['snapPoints']): ReadonlyArray<number> | undefined {
  const { height } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const heights = snapPoints?.length ? resolveSnapHeights(snapPoints, height - top) : undefined;
  const [known, setKnown] = useState(heights);

  useEffect(() => warnAboutOrder(known ?? []), [known]);

  /* A new array of the same numbers must not restart the gesture. */
  if (known?.join() !== heights?.join()) {
    setKnown(heights);

    return heights;
  }

  return known;
}

export function useSnapState(props: SnapProps): SnapState {
  const { snapIndex, defaultSnapIndex = 0, onSnapChange } = props;
  const heights = useSnapHeights(props.snapPoints);
  const [own, setOwn] = useState(defaultSnapIndex);
  const [release, setRelease] = useState<SnapState['release']>();
  const count = heights?.length ?? 1;
  const index = Math.min(Math.max(snapIndex ?? own, 0), count - 1);
  const choose = (next: number) => {
    setRelease({ index: next });
    setOwn(next);

    if (next !== index) {
      onSnapChange?.(next);
    }
  };

  return {
    heights,
    index,
    release,
    isOpen: useDialogOpen(),
    choose,
    next: () => {
      const following = (index + 1) % count;

      setOwn(following);

      if (following !== index) {
        onSnapChange?.(following);
      }
    },
  };
}
