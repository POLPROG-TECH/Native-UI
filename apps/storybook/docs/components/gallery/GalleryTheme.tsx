import type { CSSProperties, ReactNode } from 'react';
import { NativeUIProvider, useTheme } from '@polprog/native-ui';
import { useAppearanceConfig } from '../appearance/useAppearanceConfig';

type CanvasStyle = CSSProperties & { '--gallery-canvas': string };

function Canvas({ children }: { children: ReactNode }) {
  const canvas: CanvasStyle = { '--gallery-canvas': useTheme().colors.background };

  return <div style={canvas}>{children}</div>;
}

export function GalleryTheme({ children }: { children: ReactNode }) {
  return (
    <NativeUIProvider config={useAppearanceConfig()}>
      <Canvas>{children}</Canvas>
    </NativeUIProvider>
  );
}
