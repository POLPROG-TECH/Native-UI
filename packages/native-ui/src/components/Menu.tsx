import { useTheme } from '../theme';
import { MenuContent } from './menu/MenuContent';
import { MenuTrigger } from './menu/MenuTrigger';
import type { MenuProps } from './menu/types';
import { PopoverDialog } from './popover/PopoverDialog';
import { POPOVER_ALIGN, POPOVER_PLACEMENT } from './popover/types';
import { usePopover } from './popover/usePopover';

export { MENU_ITEM_TONE, MENU_OPEN_ON } from './menu/types';
export type {
  MenuEntry,
  MenuItem,
  MenuItemTone,
  MenuLongPressTriggerProps,
  MenuOpenOn,
  MenuProps,
  MenuSection,
} from './menu/types';

/** The top left corner of a menu lies under the pointer, as in the menus of the system. */
const POINTER_OFFSET = 0;

/**
 * Actions in a card next to the button that opens it, or next to whatever is
 * held down (`openOn="longPress"`). Choosing one closes the menu first and then
 * runs it, so an action may open another overlay. For many actions on a phone,
 * or for long texts, take `ActionSheet`.
 *
 * In a browser the arrow keys, Home, End and the first letters of a label move
 * between the rows. A long press is hard to discover, so offer the same actions
 * in a visible place as well. Dimensions come from `theme.components.menu`, the
 * card from `theme.components.popover`.
 *
 * @example
 * ```tsx
 * <Menu
 *   trigger={(props) => (
 *     <IconButton icon={<MoreIcon />} accessibilityLabel="Invoice actions" {...props} />
 *   )}
 *   items={[
 *     { id: 'share', label: 'Share', onPress: share },
 *     { id: 'copy', label: 'Duplicate', hint: '⌘D', onPress: duplicate },
 *     {
 *       id: 'danger',
 *       items: [{ id: 'delete', label: 'Delete', tone: 'destructive', onPress: remove }],
 *     },
 *   ]}
 * />
 * ```
 */
export function Menu(props: MenuProps) {
  const { items, title, placement = POPOVER_PLACEMENT.bottom, align = POPOVER_ALIGN.start } = props;
  const { popover, menu } = useTheme().components;
  const { trigger, dialog, openAt, close, isPoint } = usePopover(props);
  const { minWidth, maxWidth, padding } = menu;

  return (
    <>
      <MenuTrigger {...trigger} menu={props} isOpen={dialog.isOpen} onOpenAt={openAt} />
      <PopoverDialog
        {...dialog}
        name={props.accessibilityLabel ?? title}
        placement={placement}
        align={align}
        offset={isPoint ? POINTER_OFFSET : popover.offset}
        style={[{ minWidth, maxWidth }, props.style]}
        contentStyle={{ padding }}
        testID={props.testID}
      >
        <MenuContent items={items} title={title} onClose={close} />
      </PopoverDialog>
    </>
  );
}
