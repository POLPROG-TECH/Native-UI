import { Text, View, type TextStyle } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { getHaptics } from '../../utils/haptics';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { isWeb } from '../../utils/platform';
import { withoutOutline } from '../../utils/withoutOutline';
import { useWhileDialogOpen } from '../dialog/useWhileDialogOpen';
import { popoverEdgeColor } from '../popover/popoverStyles';
import { MenuRow, type MenuColumns } from './MenuRow';
import { groupEntries, type MenuGroup } from './menuSections';
import type { MenuItem, MenuProps } from './types';
import { useMenuCursor, type MenuCursor } from './useMenuCursor';

interface MenuContentProps extends Pick<MenuProps, 'items' | 'title'> {
  onClose: () => void;
}

interface SectionProps {
  group: MenuGroup;
  rowCount: number;
  columns: MenuColumns;
  cursor: MenuCursor;
  onSelect: (item: MenuItem) => void;
}

function captionStyle(theme: Theme): TextStyle {
  const tokens = theme.components.menu;

  return {
    ...theme.typography[tokens.titleVariant],
    alignSelf: 'flex-start',
    color: theme.colors.textSecondary,
    paddingHorizontal: tokens.itemPaddingHorizontal,
    paddingVertical: tokens.itemPaddingVertical,
  };
}

function MenuTitle({ title }: { title: string }) {
  const theme = useTheme();

  return (
    <Text {...headingProps(HEADING_LEVEL.section)} style={captionStyle(theme)}>
      {title}
    </Text>
  );
}

function SectionDivider() {
  const theme = useTheme();
  const { padding, dividerWidth, itemPaddingHorizontal } = theme.components.menu;

  return (
    <View
      {...hiddenFromAccessibility}
      style={{
        height: dividerWidth,
        backgroundColor: popoverEdgeColor(theme),
        marginVertical: padding,
        marginHorizontal: itemPaddingHorizontal,
      }}
    />
  );
}

/** A browser reads the title as the name of the group, so there the text itself is silent. */
function SectionTitle({ title }: { title: string }) {
  const theme = useTheme();

  return (
    <Text {...(isWeb() ? { 'aria-hidden': true } : {})} style={captionStyle(theme)}>
      {title}
    </Text>
  );
}

function groupProps(title: string | undefined) {
  return isWeb() && title ? ({ role: 'group', 'aria-label': title } as const) : {};
}

function Section({ group, ...row }: SectionProps) {
  return (
    <View {...groupProps(group.title)}>
      {group.title ? <SectionTitle title={group.title} /> : null}
      {group.rows.map(({ item, index }) => (
        <MenuRow key={item.id} item={item} index={index} {...row} />
      ))}
    </View>
  );
}

function columnsOf(items: ReadonlyArray<MenuItem>): MenuColumns {
  return {
    hasIcons: items.some(({ icon }) => Boolean(icon)),
    hasMarks: items.some(({ selected }) => selected !== undefined),
  };
}

function runItem(item: MenuItem, onClose: () => void): void {
  if (item.disabled) {
    return;
  }

  getHaptics().light();
  onClose();
  item.onPress();
}

export function MenuContent({ items: entries, title, onClose }: MenuContentProps) {
  const groups = groupEntries(entries);
  const items = groups.flatMap(({ rows }) => rows.map(({ item }) => item));
  const onSelect = useWhileDialogOpen((item: MenuItem) => runItem(item, onClose));
  const { cursor, menuProps } = useMenuCursor({ items, onSelect, onClose });
  const shared = { rowCount: items.length, columns: columnsOf(items), cursor, onSelect };

  return (
    <>
      {title ? <MenuTitle title={title} /> : null}
      <View {...menuProps} accessibilityRole="menu" style={withoutOutline()}>
        {groups.map((group, place) => (
          <View key={group.id}>
            {place > 0 && <SectionDivider />}
            <Section group={group} {...shared} />
          </View>
        ))}
      </View>
    </>
  );
}
