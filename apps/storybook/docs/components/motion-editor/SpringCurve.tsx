import type { MotionKind } from '@polprog/native-ui';
import { landingText, useMotionCopy } from './motionCopy';
import { curvePath, overshootPercent, type CurveFrame } from './springMath';

const FRAME: CurveFrame = { width: 320, height: 96, spanMs: 1000, highest: 1.6 };
const GOAL_HEIGHT = FRAME.height - FRAME.height / FRAME.highest;

interface SpringCurveProps {
  kind: MotionKind;
  durationMs: number;
  bounce: number;
}

/** The way of the move over one second. The dashed line is where it has to stop. */
export function SpringCurve({ kind, durationMs, bounce }: SpringCurveProps) {
  const copy = useMotionCopy();
  const landing = landingText(copy, overshootPercent(bounce));

  return (
    <svg
      className="nui-motion-curve"
      viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={copy.curveLabel(copy.kinds[kind].title, durationMs, landing)}
    >
      <line x1={0} x2={FRAME.width} y1={GOAL_HEIGHT} y2={GOAL_HEIGHT} />
      <path d={curvePath(durationMs, bounce, FRAME)} />
    </svg>
  );
}
