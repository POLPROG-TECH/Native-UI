import type React from 'react';
import { ScrollView, type LayoutChangeEvent } from 'react-native';
import type { TabItem } from './TabButton';
import { useRevealSelectedTab } from './useRevealSelectedTab';

const SCROLL_EVENT_INTERVAL_MS = 16;

export interface ScrollableTabRowProps<T extends string> {
  tabs: ReadonlyArray<TabItem<T>>;
  selected: T;
  /** Moves with the tabs, so it has to lie inside the scrolled row. */
  indicator: React.ReactNode;
  renderTab: (tab: TabItem<T>, onLayout: (event: LayoutChangeEvent) => void) => React.ReactNode;
}

export function ScrollableTabRow<T extends string>(props: ScrollableTabRowProps<T>) {
  const { tabs, selected, indicator, renderTab } = props;
  const values = tabs.map((tab) => tab.value);
  const { scrollRef, onTabLayout, scrollProps } = useRevealSelectedTab(values, selected);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      scrollEventThrottle={SCROLL_EVENT_INTERVAL_MS}
      {...scrollProps}
    >
      {indicator}
      {tabs.map((tab) => renderTab(tab, (event) => onTabLayout(tab.value, event)))}
    </ScrollView>
  );
}
