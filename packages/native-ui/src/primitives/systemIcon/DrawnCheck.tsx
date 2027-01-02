import { View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { leftToRightProps } from '../../utils/leftToRightProps';
import { CHECK_STROKES, SHORT_SHARE, strokeStyle, type CheckStroke } from './checkStrokes';
import { strokeOf } from './glyphGeometry';

export interface DrawnCheckProps {
  /** 0 is an empty box, 1 a finished check mark. */
  progress: SharedValue<number>;
  size: number;
  color: string;
  testID?: string;
}

interface StrokePart {
  stroke: CheckStroke;
  /** The part of the whole move in which this stroke is drawn. */
  startsAt: number;
  endsAt: number;
}

const PARTS: ReadonlyArray<StrokePart> = [
  { stroke: CHECK_STROKES.short, startsAt: 0, endsAt: SHORT_SHARE },
  { stroke: CHECK_STROKES.long, startsAt: SHORT_SHARE, endsAt: 1 },
];

type PenProps = Pick<DrawnCheckProps, 'progress' | 'size' | 'color'> &
  StrokePart & { thickness: number };

function PenStroke(props: PenProps) {
  const { stroke, startsAt, endsAt, progress, size, color, thickness } = props;
  const fullLength = stroke.length * size;
  const growStyle = useAnimatedStyle(() => {
    const drawn = Math.max(0, (progress.get() - startsAt) / (endsAt - startsAt));
    const reach = endsAt === 1 ? drawn : Math.min(1, drawn);

    return { width: thickness + fullLength * reach, opacity: drawn > 0 ? 1 : 0 };
  }, [progress, startsAt, endsAt, thickness, fullLength]);

  return (
    <Animated.View
      style={[strokeStyle(stroke, { box: size, stroke: thickness, color }), growStyle]}
    />
  );
}

/** A check mark that is drawn like with a pen: down the short stroke, then up the long one. */
export function DrawnCheck(props: DrawnCheckProps) {
  const { progress, size, color, testID } = props;
  const thickness = strokeOf(size);

  return (
    <View
      testID={testID}
      {...hiddenFromAccessibility}
      {...leftToRightProps({ width: size, height: size })}
    >
      {PARTS.map((part) => (
        <PenStroke
          key={part.startsAt}
          {...part}
          progress={progress}
          size={size}
          color={color}
          thickness={thickness}
        />
      ))}
    </View>
  );
}
