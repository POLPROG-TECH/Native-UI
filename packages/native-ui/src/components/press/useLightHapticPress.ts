import { useDebouncedPress } from '../../hooks/useDebouncedPress';
import { getHaptics } from '../../utils/haptics';

export function useLightHapticPress(onPress: () => void, debounceMs: number): () => void {
  return useDebouncedPress(() => {
    getHaptics().light();
    onPress();
  }, debounceMs);
}
