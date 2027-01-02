import { ChoiceField } from '../controls/ChoiceField';
import { RangeField } from '../controls/RangeField';
import { useMotionCopy } from './motionCopy';
import { SPEED_RANGE, type MotionSettings, type Playback } from './motionSettings';
import type { MotionActions } from './useMotionSettings';

const DECIMALS = 2;

const times = (speed: number) => `${speed.toFixed(DECIMALS)}×`;

interface MotionPanelProps {
  settings: MotionSettings;
  actions: MotionActions;
  playback: Playback;
  onPlayback: (playback: Playback) => void;
  onPlayAll: () => void;
}

export function MotionPanel(props: MotionPanelProps) {
  const { settings, actions, playback, onPlayback, onPlayAll } = props;
  const copy = useMotionCopy();

  return (
    <section className="nui-editor-panel nui-motion-settings" aria-label={copy.settingsLabel}>
      <ChoiceField
        label={copy.character}
        options={copy.characters}
        value={settings.preset}
        onChange={actions.choosePreset}
      />
      <RangeField
        label={copy.speed}
        hint={copy.speedHint}
        value={settings.speed}
        range={SPEED_RANGE}
        format={times}
        onChange={actions.setSpeed}
      />
      <ChoiceField
        label={copy.playback}
        options={copy.playbacks}
        value={playback}
        onChange={onPlayback}
      />
      <div className="nui-motion-actions">
        <button type="button" className="nui-editor-button" onClick={onPlayAll}>
          {copy.playAll}
        </button>
        <button type="button" className="nui-editor-button" onClick={actions.reset}>
          {copy.reset}
        </button>
      </div>
    </section>
  );
}
