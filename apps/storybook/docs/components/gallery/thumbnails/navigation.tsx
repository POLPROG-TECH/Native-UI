import { BottomTabBar, HeaderBar, IconButton, SystemIcon, Tabs } from '@polprog/native-ui';
import { useDemoValue } from '../demoClock';
import { TabGlyph } from '../../heroShowcase/app/TabGlyph';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const ORDER = [0, 1, 2] as const;

function HeaderBarThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <HeaderBar
      title={copy.settings}
      onBack={ignore}
      right={
        <IconButton
          icon={<SystemIcon name="more" />}
          variant="ghost"
          accessibilityLabel={copy.details}
          onPress={ignore}
        />
      }
    />
  );
}

const TAB_KEYS = ['overview', 'expenses', 'settings'] as const;

function BottomTabBarThumbnail() {
  const copy = useThumbnailCopy();
  const labels = { overview: copy.home, expenses: copy.spent, settings: copy.settings };

  return (
    <BottomTabBar
      items={TAB_KEYS.map((tab) => ({
        key: tab,
        label: labels[tab],
        icon: ({ color, size }) => <TabGlyph tab={tab} color={color} size={size} />,
      }))}
      activeKey={useDemoValue<string>(TAB_KEYS)}
      onSelect={ignore}
    />
  );
}

function TabsThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Tabs
      accessibilityLabel={copy.choose}
      tabs={copy.tabs.map((label, index) => ({ label, value: String(index) }))}
      value={String(useDemoValue(ORDER))}
      onChange={ignore}
    />
  );
}

export const NAVIGATION_THUMBNAILS: ThumbnailsOf<'navigation'> = {
  HeaderBar: HeaderBarThumbnail,
  BottomTabBar: BottomTabBarThumbnail,
  Tabs: TabsThumbnail,
};
