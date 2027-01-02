import { useDocsLanguage } from '../../../shared/docsGlobals';
import type { BeforeAfterCopy } from './clipCopy';
import { PLAYBACK_RATES, rateLabel } from './playbackRate';
import type { PlaybackControls } from './usePlaybackControls';

interface ClipControlsProps {
  controls: PlaybackControls;
  copy: BeforeAfterCopy;
}

export function ClipControls({ controls, copy }: ClipControlsProps) {
  const language = useDocsLanguage();
  const { playback, togglePlaying, setRate } = controls;

  return (
    <div className="nui-clip-controls" role="group" aria-label={copy.controlsLabel}>
      <button type="button" className="nui-clip-play" onClick={togglePlaying}>
        {playback.isPlaying ? copy.pause : copy.play}
      </button>
      <div className="nui-clip-rates" role="group" aria-label={copy.speedLabel}>
        {PLAYBACK_RATES.map((rate) => (
          <button
            key={rate}
            type="button"
            aria-pressed={rate === playback.rate}
            onClick={() => setRate(rate)}
          >
            {rateLabel(rate, language)}
          </button>
        ))}
      </div>
    </div>
  );
}
