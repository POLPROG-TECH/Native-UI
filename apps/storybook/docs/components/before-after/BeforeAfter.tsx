import { useLocalized } from '../../../shared/docsGlobals';
import './beforeAfter.css';
import { ClipCard } from './ClipCard';
import { ClipControls } from './ClipControls';
import { BEFORE_AFTER_COPY } from './clipCopy';
import { CLIPS, LEAD_CLIP } from './clipList';
import { usePlaybackControls } from './usePlaybackControls';

export function BeforeAfter() {
  const copy = useLocalized(BEFORE_AFTER_COPY);
  const controls = usePlaybackControls();
  const { playback } = controls;

  return (
    <div className="nui-before-after">
      <ClipControls controls={controls} copy={copy} />
      <div className="nui-clip-lead">
        <ClipCard clip={LEAD_CLIP} copy={copy} playback={playback} />
      </div>
      <div className="nui-clip-grid">
        {CLIPS.map((clip) => (
          <ClipCard key={clip.id} clip={clip} copy={copy} playback={playback} />
        ))}
      </div>
    </div>
  );
}
