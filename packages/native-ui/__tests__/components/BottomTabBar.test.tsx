import { screen, fireEvent } from '@testing-library/react';
import { BottomTabBar, type BottomTabBarItem } from '../../src/components/BottomTabBar';
import { renderWithTheme } from '../test-utils';

type TabBadge = BottomTabBarItem['badge'];

function makeItems(homeBadge?: TabBadge): BottomTabBarItem[] {
  return [
    { key: 'home', label: 'Home', icon: () => <span>H</span>, badge: homeBadge },
    { key: 'search', label: 'Search', icon: () => <span>S</span> },
    { key: 'profile', label: 'Profile', icon: () => <span>P</span> },
  ];
}

function renderTabs({ activeKey = 'home', badge }: { activeKey?: string; badge?: TabBadge } = {}) {
  const onSelect = jest.fn();
  const view = renderWithTheme(
    <BottomTabBar items={makeItems(badge)} activeKey={activeKey} onSelect={onSelect} />,
  );

  return { ...view, onSelect, tabs: screen.getAllByRole('tab') };
}

describe('BottomTabBar', () => {
  describe('GIVEN a BottomTabBar with three items', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN it is a list of tabs, each with its icon above its label', () => {
        const { tabs } = renderTabs();

        expect(screen.getByRole('tablist')).toBeInTheDocument();
        expect(tabs.map((tab) => tab.textContent)).toEqual(['HHome', 'SSearch', 'PProfile']);
      });
    });
  });

  describe('GIVEN a BottomTabBar with a mocked onSelect callback', () => {
    describe('WHEN the "Search" tab is clicked', () => {
      it('THEN onSelect is called once with the "search" key', () => {
        const { onSelect } = renderTabs();

        fireEvent.click(screen.getByRole('tab', { name: 'Search' }));

        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect).toHaveBeenCalledWith('search');
      });
    });
  });

  describe('GIVEN a BottomTabBar with "profile" as the active key', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN only that tab is announced as selected', () => {
        const { tabs } = renderTabs({ activeKey: 'profile' });

        expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual([
          'false',
          'false',
          'true',
        ]);
      });
    });
  });

  describe('GIVEN a BottomTabBar whose first item has something to report', () => {
    describe('WHEN the component is rendered', () => {
      it.each([
        { badge: 5, shown: '5' },
        { badge: 250, shown: '99+' },
        { badge: 'NEW', shown: 'NEW' },
      ])('THEN a badge of $badge is drawn as "$shown" and is read after the label', (sample) => {
        renderTabs({ badge: sample.badge });

        expect(screen.getByText(sample.shown)).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: `Home, ${sample.shown}` })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a BottomTabBar whose first item has nothing to report', () => {
    describe('WHEN the component is rendered', () => {
      it.each([0, -3, ''])('THEN a badge of "%s" looks and reads like no badge at all', (badge) => {
        const withoutBadge = renderTabs();
        const expected = withoutBadge.container.innerHTML;
        withoutBadge.unmount();

        const { container } = renderTabs({ badge });

        expect(container.innerHTML).toBe(expected);
      });
    });
  });
});
