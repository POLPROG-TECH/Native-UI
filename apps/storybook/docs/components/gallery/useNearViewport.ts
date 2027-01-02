import { useEffect, useRef, useState } from 'react';

/** About one screen ahead, so a miniature is ready before it can be seen. */
const AHEAD = '600px 0px';

/** Only the miniatures around the visible part of the page are mounted. */
export function useNearViewport<Target extends Element>() {
  const ref = useRef<Target>(null);
  const [isNear, setNear] = useState(false);

  useEffect(() => {
    const target = ref.current;

    if (target === null) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => setNear(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: AHEAD },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return { ref, isNear };
}
