import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import type { HapticsInterface } from '../utils/haptics';
import { useSegmentSelection } from './segmentedControl/useSegmentSelection';
import { ScrollableTabRow } from './tabs/ScrollableTabRow';
import { SlidingMark } from './selection/SlidingMark';
import { useSlidingSpan } from './selection/useSlidingSpan';
import { TabButton, tabIndicatorStyle, type TabItem } from './tabs/TabButton';

export type { TabItem } from './tabs/TabButton';

export interface TabsProps<T extends string> {
  tabs: ReadonlyArray<TabItem<T>>;
  value: T;
  onChange: (value: T) => void;
  /**
   * Tabs keep their natural width and the row scrolls horizontally. Use it
   * when the labels do not fit side by side. The row scrolls on its own to
   * keep the selected tab visible.
   * @default false (equal-width tabs)
   */
  scrollable?: boolean;
  /** Disables every tab. @default false */
  disabled?: boolean;
  /** Haptic played on change, or `false`. @default 'light' */
  haptic?: keyof HapticsInterface | false;
  /** Accessible name of the tab list (e.g. "Order status"). */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Row of tabs with a line that slides under the selected one, for switching between
 * views of the same screen. It only renders the tab row: the app shows the
 * content that matches `value`. For two to four short, equally important
 * options inside a form, use `SegmentedControl` instead. Dimensions and
 * colors come from `theme.components.tabs`.
 *
 * @example
 * ```tsx
 * <Tabs
 *   accessibilityLabel="Orders"
 *   tabs={[
 *     { value: 'open', label: 'Open' },
 *     { value: 'done', label: 'Completed' },
 *   ]}
 *   value={tab}
 *   onChange={setTab}
 * />
 * ```
 */
export function Tabs<T extends string>(props: TabsProps<T>) {
  const { tabs, value, scrollable = false } = props;
  const theme = useTheme();
  const { indicator, renderTab } = useTabRow(props, scrollable);

  return (
    <View
      testID={props.testID}
      accessibilityRole="tablist"
      accessibilityLabel={props.accessibilityLabel}
      style={[styles.row, rowBorder(theme), props.style]}
    >
      {scrollable ? (
        <ScrollableTabRow
          tabs={tabs}
          selected={value}
          indicator={indicator}
          renderTab={renderTab}
        />
      ) : (
        <>
          {indicator}
          {tabs.map((tab) => renderTab(tab))}
        </>
      )}
    </View>
  );
}

function useTabRow<T extends string>(props: TabsProps<T>, scrollable: boolean) {
  const { value, disabled = false, haptic = 'light' } = props;
  const theme = useTheme();
  const { press } = useSegmentSelection(value, haptic, props.onChange);
  const values = props.tabs.map((tab) => tab.value);
  const span = useSlidingSpan({ selected: value, values }, theme.components.tabs);
  const renderTab = (tab: TabItem<T>, onLayout?: (event: LayoutChangeEvent) => void) => (
    <TabButton
      key={tab.value}
      tab={tab}
      selected={tab.value === value}
      disabled={disabled || tab.disabled === true}
      stretch={!scrollable}
      hasIndicator={span.box !== undefined}
      onSelect={press}
      onLayout={(event) => {
        span.onItemLayout(tab.value, event);
        onLayout?.(event);
      }}
    />
  );

  return { indicator: <SlidingMark span={span} style={tabIndicatorStyle(theme)} />, renderTab };
}

function rowBorder(theme: Theme): ViewStyle {
  return {
    borderBottomWidth: theme.components.tabs.borderWidth,
    borderBottomColor: theme.colors.divider,
  };
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
});
