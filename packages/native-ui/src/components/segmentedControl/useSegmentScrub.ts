import { useSharedValue } from 'react-native-reanimated';
import { DRAG_AXIS, type DragPlan } from '../../gestures/types';
import type { ItemBoxes } from '../selection/useSlidingSpan';

export interface SegmentScrubOptions {
  /** Of the segments there are now. */
  values: ReadonlyArray<string>;
  boxes: ItemBoxes;
  isEnabled: boolean;
  /** Called for whatever segment is under the finger, also a disabled one. */
  onReach: (value: string) => void;
  onHold: (isHeld: boolean) => void;
  onLetGo: () => void;
}

interface SegmentEdges {
  value: string;
  left: number;
  right: number;
}

/** The segment under the finger, `null` when the finger let go. */
export type ScrubMessage = string | null;

type SegmentPlaces = Pick<SegmentScrubOptions, 'values' | 'boxes'>;

/** The boxes remember removed segments too, so the values decide. */
function edgesOf({ values, boxes }: SegmentPlaces): SegmentEdges[] {
  return values.flatMap((value) => {
    const box = boxes.get(value);

    return box ? [{ value, left: box.x, right: box.x + box.width }] : [];
  });
}

function useSegmentFinder(
  places: SegmentPlaces,
): Pick<DragPlan<ScrubMessage>, 'onTouch' | 'onMove'> {
  const edges = edgesOf(places);
  const reached = useSharedValue<ScrubMessage>(null);

  return {
    onTouch: () => {
      'worklet';

      reached.set(null);
    },
    onMove: ({ x }, tell) => {
      'worklet';

      const segment = edges.find(({ left, right }) => x >= left && x < right);

      if (segment && segment.value !== reached.get()) {
        reached.set(segment.value);
        tell(segment.value);
      }
    },
  };
}

/** Chooses segments while a finger slides over them, like the control of iOS. */
export function useSegmentScrub(options: SegmentScrubOptions): DragPlan<ScrubMessage> {
  const { isEnabled, onReach, onHold, onLetGo } = options;

  return {
    ...useSegmentFinder(options),
    axis: DRAG_AXIS.horizontal,
    isEnabled,
    onRelease: (_move, tell) => {
      'worklet';

      tell(null);
    },
    onCancel: (tell) => {
      'worklet';

      tell(null);
    },
    /* The segment that loses the touch reports its end after this gesture has begun. */
    onMessage: (value) => {
      onHold(value !== null);

      if (value === null) {
        onLetGo();
      } else {
        onReach(value);
      }
    },
  };
}
