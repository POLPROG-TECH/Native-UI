import { useEffect, useLayoutEffect, useState } from 'react';
import { useTheme } from '../../theme';
import { TabRowScroller, type TabRowOptions } from './TabRowScroller';

export function useRevealSelectedTab(values: ReadonlyArray<string>, selected: string) {
  const { components, reduceAnimations } = useTheme();
  const options: TabRowOptions = {
    values,
    selected,
    inset: components.tabs.paddingHorizontal,
    isAnimated: !reduceAnimations,
  };
  const [scroller] = useState(() => new TabRowScroller(options));

  useLayoutEffect(() => {
    scroller.configure(options);
  });

  useEffect(() => {
    scroller.follow();
  }, [scroller, selected]);

  return {
    scrollRef: scroller.attach,
    onTabLayout: scroller.handleTabLayout,
    scrollProps: scroller.scrollProps,
  };
}
