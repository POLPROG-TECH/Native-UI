import { useState } from 'react';

export type AvatarSource = { uri: string } | number;

function sourceKey(source: AvatarSource): string | number {
  return typeof source === 'number' ? source : source.uri;
}

export function useAvatarSource(source: AvatarSource | undefined) {
  const [failedKey, setFailedKey] = useState<string | number | null>(null);
  const key = source === undefined ? '' : sourceKey(source);
  const usable = key !== '' && key !== failedKey ? source : undefined;

  return { usable, onError: () => setFailedKey(key) };
}
