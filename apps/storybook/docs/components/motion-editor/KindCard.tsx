import { useTheme, type MotionKind } from '@polprog/native-ui';
import { RangeField } from '../controls/RangeField';
import { DEMOS } from './demos/demos';
import { landingText, useMotionCopy } from './motionCopy';
import { BOUNCE_RANGE, moveTimesOf, PLAYBACK_RATE, type Playback } from './motionSettings';
import { SpringCurve } from './SpringCurve';
import { overshootPercent } from './springMath';
import { useReplay } from './useReplay';

const DECIMALS = 2;

const twoDecimals = (value: number) => value.toFixed(DECIMALS);

interface KindCardProps {
  kind: MotionKind;
  /** What the slider shows. The demo follows when the browser has time. */
  bounce: number;
  playback: Playback;
  /** Grows when the whole page is played. */
  pageRound: number;
  onBounce: (kind: MotionKind, bounce: number) => void;
}

function CardHeader({ kind, onPlay }: { kind: MotionKind; onPlay: () => void }) {
  const copy = useMotionCopy();
  const { title, what } = copy.kinds[kind];

  return (
    <div className="nui-motion-heading">
      <div>
        <h3>{title}</h3>
        <p>{what}</p>
      </div>
      {DEMOS[kind].isPlayable ? (
        <button
          type="button"
          className="nui-editor-button"
          aria-label={copy.play(title)}
          onClick={onPlay}
        >
          {copy.playShort}
        </button>
      ) : null}
    </div>
  );
}

export function KindCard({ kind, bounce, playback, pageRound, onBounce }: KindCardProps) {
  const copy = useMotionCopy();
  const theme = useTheme();
  const { count, play } = useReplay(theme.motion.speed, theme.motion.bounce[kind]);
  const durationMs = Math.round(moveTimesOf(theme)[kind] * PLAYBACK_RATE[playback]);
  const { Component } = DEMOS[kind];

  return (
    <li className="nui-motion-card">
      <CardHeader kind={kind} onPlay={play} />
      <SpringCurve kind={kind} durationMs={durationMs} bounce={bounce} />
      <RangeField
        label={`${copy.bounce}: ${copy.kinds[kind].title}`}
        hint={`${landingText(copy, overshootPercent(bounce))}, ${durationMs} ms`}
        value={bounce}
        range={BOUNCE_RANGE}
        format={twoDecimals}
        onChange={(next) => onBounce(kind, next)}
      />
      <div className="nui-motion-stage sb-unstyled">
        <Component round={pageRound + count} />
      </div>
    </li>
  );
}
