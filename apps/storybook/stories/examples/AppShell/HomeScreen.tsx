import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomTabBar,
  HeaderBar,
  ListItem,
  ScreenContainer,
  Section,
  SystemIcon,
  useTheme,
  type BottomTabBarItem,
} from '@polprog/native-ui';

const TABS: BottomTabBarItem[] = [
  { key: 'tasks', label: 'Tasks', icon: (props) => <SystemIcon name="check" {...props} /> },
  { key: 'search', label: 'Search', icon: (props) => <SystemIcon name="search" {...props} /> },
  { key: 'more', label: 'More', icon: (props) => <SystemIcon name="more" {...props} /> },
];

export function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('tasks');
  const title = TABS.find(({ key }) => key === activeTab)?.label;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenContainer edges={['top']} padded={false}>
        <HeaderBar title={title} style={{ paddingHorizontal: theme.spacing.md }} />
        <ScrollView>
          <Section title="Today">
            <ListItem title="Morning walk" subtitle="30 minutes" />
            <ListItem title="Water the plants" hideDivider />
          </Section>
          <Section title="Recent">
            <ListItem title="Groceries" value="42.00" hideDivider />
          </Section>
        </ScrollView>
      </ScreenContainer>
      <BottomTabBar
        items={TABS}
        activeKey={activeTab}
        onSelect={setActiveTab}
        safeBottomInset={insets.bottom}
      />
    </View>
  );
}
