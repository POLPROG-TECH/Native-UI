import { useTheme } from '../theme';
import { ConfettiBurst } from './confetti/ConfettiBurst';
import { useConfettiBurst } from './confetti/useConfettiBurst';

export interface ConfettiOverlayProps {
  /**
   * Triggers the burst when it transitions from `false` to `true`. Turning it
   * off lets the running burst finish.
   */
  visible: boolean;
  /**
   * Total number of confetti pieces rendered.
   * @default theme.components.confetti.particleCount (40)
   */
  particleCount?: number;
  /**
   * How long the overlay remains visible before auto-hiding (ms).
   * @default theme.components.confetti.durationMs (3000)
   */
  duration?: number;
  /**
   * Color palette; pieces are picked round-robin.
   * @default theme.components.confetti.colors
   */
  colors?: ReadonlyArray<string>;
  /** Called when the overlay auto-hides. */
  onComplete?: () => void;
  /**
   * When `true`, overrides `theme.reduceAnimations` and forces the burst to
   * render. Useful for celebration moments where motion is the point; leave
   * `false` (default) to honor the accessibility preference.
   * @default false
   */
  forceAnimation?: boolean;
  /** Test ID forwarded to the overlay container while it is shown. */
  testID?: string;
}

/**
 * Celebratory confetti burst overlay. Mount once near the root of a screen and
 * toggle `visible` to fire it. The overlay ignores pointer events so it never
 * blocks user interaction.
 *
 * Defaults and the particle physics come from `theme.components.confetti`.
 *
 * Honors `theme.reduceAnimations` by default - pass `forceAnimation` to opt
 * out when the animation is essential to the moment being celebrated.
 *
 * @example
 * ```tsx
 * <ConfettiOverlay
 *   visible={justCompletedGoal}
 *   duration={2500}
 *   onComplete={() => setJustCompletedGoal(false)}
 * />
 * ```
 */
export function ConfettiOverlay(props: ConfettiOverlayProps) {
  const { visible, forceAnimation = false, onComplete, testID } = props;
  const tokens = useTheme().components.confetti;
  const duration = props.duration ?? tokens.durationMs;
  const { show, burstKey } = useConfettiBurst({ visible, forceAnimation, duration, onComplete });

  if (!show) {
    return null;
  }

  return (
    <ConfettiBurst
      burstKey={burstKey}
      particleCount={props.particleCount ?? tokens.particleCount}
      durationMs={duration}
      colors={props.colors ?? tokens.colors}
      tokens={tokens}
      testID={testID}
    />
  );
}
