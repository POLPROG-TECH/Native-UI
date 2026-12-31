import { useEffect, type RefObject } from 'react';

export const SCREEN_SCALE_PROPERTY = '--device-screen-scale';

/** The content is laid out at the real width of the device and scaled to the drawn one. */
export function useScreenScale(ref: RefObject<HTMLElement | null>, logicalWidth: number): void {
  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const apply = () => {
      const scale = element.clientWidth / logicalWidth;

      element.style.setProperty(SCREEN_SCALE_PROPERTY, scale.toFixed(4));
    };

    const observer = new ResizeObserver(apply);

    apply();
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, logicalWidth]);
}
