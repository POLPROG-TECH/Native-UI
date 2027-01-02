const QUIET_MS = 120;

/** A skeleton or a spinner never stops, so nobody waits for it longer than this. */
const LONGEST_WAIT_MS = 1200;

const RUNNING: AnimationPlayState = 'running';

/** An entering element of Reanimated runs as a CSS animation, which changes no style. */
function isAnimating(): boolean {
  return document
    .getAnimations()
    .some(
      ({ effect, playState }) =>
        playState === RUNNING && Number.isFinite(Number(effect?.getComputedTiming().endTime)),
    );
}

/**
 * Resolves when nothing has moved for a moment. Without it axe measures the
 * contrast of a text that is still fading in.
 */
export function motionAtRest(): Promise<void> {
  return new Promise((resolve) => {
    const finish = () => {
      observer.disconnect();
      clearTimeout(quiet);
      clearTimeout(longest);
      resolve();
    };

    const rest = () => {
      if (isAnimating()) {
        quiet = setTimeout(rest, QUIET_MS);
      } else {
        finish();
      }
    };

    let quiet = setTimeout(rest, QUIET_MS);
    const longest = setTimeout(finish, LONGEST_WAIT_MS);
    const observer = new MutationObserver(() => {
      clearTimeout(quiet);
      quiet = setTimeout(rest, QUIET_MS);
    });

    observer.observe(document.body, { attributeFilter: ['style'], subtree: true });
  });
}
