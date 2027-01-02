import { useDeferredValue, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Source } from '@storybook/addon-docs/blocks';
import { NativeUIProvider, useTheme } from '@polprog/native-ui';
import { schemeForGlobals } from '../../../.storybook/schemeSync';
import { useDocsGlobal } from '../../../shared/docsGlobals';
import { SCHEME } from '../../../shared/scheme';
import { useAppearanceConfig } from '../appearance/useAppearanceConfig';
import { KindCard } from './KindCard';
import { useMotionCopy } from './motionCopy';
import { MotionPanel } from './MotionPanel';
import { motionCodeOf } from './motionOutput';
import {
  MOTION_KINDS,
  PLAYBACK,
  playbackMotion,
  type MotionSettings,
  type Playback,
} from './motionSettings';
import { useMotionSettings } from './useMotionSettings';
import '../editors/editorShell.css';
import './motionEditor.css';

type StageStyle = CSSProperties & { '--motion-stage': string };

function Stages({ children }: { children: ReactNode }) {
  const { colors, reduceAnimations } = useTheme();
  const copy = useMotionCopy();
  const stage: StageStyle = { '--motion-stage': colors.background };

  return (
    <>
      <p className="nui-motion-reduced" role="status">
        {reduceAnimations ? copy.reduced : ''}
      </p>
      <ul className="nui-motion-cards" style={stage}>
        {children}
      </ul>
    </>
  );
}

function MotionCode({ settings }: { settings: MotionSettings }) {
  const copy = useMotionCopy();
  const scheme = useDocsGlobal(schemeForGlobals);

  return (
    <section className="nui-editor-section">
      <h2 className="nui-editor-heading">{copy.codeTitle}</h2>
      <p className="nui-editor-lead">{copy.codeLead}</p>
      <Source code={motionCodeOf(settings)} language="tsx" dark={scheme === SCHEME.dark} />
    </section>
  );
}

/** The controls answer at once; the components follow when the browser has time. */
export function MotionEditor() {
  const { settings, ...actions } = useMotionSettings();
  const [playback, setPlayback] = useState<Playback>(PLAYBACK.real);
  const [pageRound, setPageRound] = useState(0);
  const settled = useDeferredValue(settings);
  const appearance = useAppearanceConfig();
  const motion = useMemo(() => playbackMotion(settled, playback), [settled, playback]);

  return (
    <div className="nui-editor">
      <MotionPanel
        settings={settings}
        actions={actions}
        playback={playback}
        onPlayback={setPlayback}
        onPlayAll={() => setPageRound((round) => round + 1)}
      />
      <NativeUIProvider config={{ ...appearance, motion }}>
        <Stages>
          {MOTION_KINDS.map((kind) => (
            <KindCard
              key={kind}
              kind={kind}
              bounce={settings.bounce[kind]}
              playback={playback}
              pageRound={pageRound}
              onBounce={actions.setBounce}
            />
          ))}
        </Stages>
      </NativeUIProvider>
      <MotionCode settings={settled} />
    </div>
  );
}
