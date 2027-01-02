import type { BeforeAfterCopy } from './clipCopy';
import { clipUrl, SIDE_WIDTH, type Clip } from './clipList';
import { useClipPlayback, type Playback } from './useClipPlayback';

interface ClipCardProps {
  clip: Clip;
  copy: BeforeAfterCopy;
  playback: Playback;
}

export function ClipCard({ clip, copy, playback }: ClipCardProps) {
  const { id, name, height, story } = clip;
  const { shows, before, now } = copy.clips[id];
  const video = useClipPlayback(playback);

  return (
    <figure className="nui-clip" data-testid={`clip-${id}`}>
      <div className="nui-clip-stage">
        <video
          ref={video}
          aria-label={copy.clipLabel(name)}
          src={clipUrl(id)}
          width={2 * SIDE_WIDTH}
          height={height}
          preload="metadata"
          loop
          muted
          playsInline
        />
      </div>
      <figcaption>
        <div className="nui-clip-head">
          <p className="nui-clip-name">
            <strong>{name}</strong> {shows}
          </p>
          <a href={story} target="_top" aria-label={copy.tryItLabel(name)}>
            {copy.tryIt}
          </a>
        </div>
        <dl className="nui-clip-sides">
          <div>
            <dt>{copy.before}</dt>
            <dd>{before}</dd>
          </div>
          <div data-side="now">
            <dt>{copy.now}</dt>
            <dd>{now}</dd>
          </div>
        </dl>
      </figcaption>
    </figure>
  );
}
