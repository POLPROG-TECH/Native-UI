import type { ComponentRef } from 'react';
import type { ScrollView } from 'react-native';
import { TabRowScroller, type TabRowOptions } from '../../src/components/tabs/TabRowScroller';
import { createLayoutEvent } from '../shared/events';

const TABS = ['home', 'offers', 'orders', 'help'];
const TAB_WIDTH = 100;
const VIEWPORT = 200;

function tabLayout(index: number) {
  const event = createLayoutEvent(TAB_WIDTH, 40);

  return {
    ...event,
    nativeEvent: { layout: { ...event.nativeEvent.layout, x: index * TAB_WIDTH } },
  };
}

function setup(selected: string) {
  const options = (value: string): TabRowOptions => ({
    values: TABS,
    selected: value,
    inset: 0,
    isAnimated: true,
  });
  const scroller = new TabRowScroller(options(selected));
  const scrollTo = jest.fn();
  scroller.attach({ scrollTo } as Partial<ComponentRef<typeof ScrollView>> as ComponentRef<
    typeof ScrollView
  >);
  TABS.forEach((name, index) => scroller.handleTabLayout(name, tabLayout(index)));
  const measure = () => {
    scroller.scrollProps.onLayout(createLayoutEvent(VIEWPORT, 40));
    scroller.scrollProps.onContentSizeChange(TABS.length * TAB_WIDTH);
  };

  const choose = (value: string) => {
    scroller.configure(options(value));
    scroller.follow();
  };

  return { scroller, scrollTo, measure, choose };
}

describe('TabRowScroller', () => {
  describe('GIVEN a selected tab outside of the visible part', () => {
    describe('WHEN the row learns its size', () => {
      it('THEN the tab is brought into view without a move', () => {
        const { scrollTo, measure } = setup('help');

        expect(scrollTo).not.toHaveBeenCalled();

        measure();

        expect(scrollTo).toHaveBeenLastCalledWith({ x: 200, animated: false });
      });
    });
  });

  describe('GIVEN a measured row', () => {
    describe('WHEN a hidden tab is chosen', () => {
      it('THEN the row glides to it', () => {
        const { scrollTo, measure, choose } = setup('home');
        measure();

        choose('orders');

        expect(scrollTo).toHaveBeenLastCalledWith({ x: 100, animated: true });
      });
    });

    describe('WHEN the user drags it while a tab is chosen', () => {
      it('THEN it waits for the finger and then goes to the tab', () => {
        const { scroller, scrollTo, measure, choose } = setup('home');
        measure();

        scroller.scrollProps.onScrollBeginDrag();
        choose('help');

        expect(scrollTo).not.toHaveBeenCalled();

        scroller.scrollProps.onScrollEndDrag();

        expect(scrollTo).toHaveBeenLastCalledWith({ x: 200, animated: true });
      });
    });

    describe('WHEN the user has scrolled the selected tab away', () => {
      it('THEN a new size of the row does not pull it back', () => {
        const { scroller, scrollTo, measure } = setup('home');
        measure();

        scroller.scrollProps.onScrollBeginDrag();
        scroller.scrollProps.onScrollEndDrag();
        measure();

        expect(scrollTo).not.toHaveBeenCalled();
      });
    });
  });
});
