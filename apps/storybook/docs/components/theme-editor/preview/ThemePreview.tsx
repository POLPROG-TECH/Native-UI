import { NativeUIProvider, type NativeUIConfig } from '@polprog/native-ui';
import { SCHEME, type Scheme } from '../../../../shared/scheme';
import { useReducedMotion } from '../../heroShowcase/useReducedMotion';
import { useEditorCopy } from '../editorCopy';
import { PreviewScreen } from './PreviewScreen';
import { usePreviewState } from './usePreviewState';

const MODES: ReadonlyArray<Scheme> = Object.values(SCHEME);

export function ThemePreview({ config }: { config: NativeUIConfig }) {
  const copy = useEditorCopy();
  const state = usePreviewState();
  const reduceAnimations = useReducedMotion();

  return (
    <div className="nui-editor-preview sb-unstyled">
      {MODES.map((mode) => (
        <section key={mode} aria-label={copy.previewLabel(copy.modes[mode])}>
          <NativeUIProvider config={{ ...config, colorMode: mode, reduceAnimations }}>
            <PreviewScreen state={state} />
          </NativeUIProvider>
        </section>
      ))}
    </div>
  );
}
