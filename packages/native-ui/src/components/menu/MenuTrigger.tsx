import type { RefObject } from 'react';
import type { TextStyle, ViewStyle } from 'react-native';
import { getHaptics } from '../../utils/haptics';
import type { ViewRef } from '../../utils/measureView';
import { isWeb } from '../../utils/platform';
import { POPUP_KIND } from '../../utils/popupKind';
import { PopoverTriggerArea } from '../popover/PopoverTriggerArea';
import { popoverTriggerProps } from '../popover/usePopover';
import type { AnchorPoint } from '../popover/usePopoverAnchor';
import { contextMenuProps } from './contextMenuProps';
import { ignoreRelease } from './ignoreRelease';
import { MENU_OPEN_ON, type MenuProps } from './types';

interface MenuTriggerProps {
  menu: MenuProps;
  isOpen: boolean;
  /** `null` opens the menu at the trigger. */
  onOpenAt: (point: AnchorPoint | null) => void;
  triggerRef: RefObject<ViewRef | null>;
  triggerID: string;
}

/** React Native types `userSelect` for text only. */
const UNSELECTABLE: ViewStyle & Pick<TextStyle, 'userSelect'> = { userSelect: 'none' };

/** A long press on text would select it in a browser, which ends the press. */
function heldStyle(): ViewStyle | undefined {
  return isWeb() ? UNSELECTABLE : undefined;
}

function renderTrigger({ menu, isOpen, onOpenAt }: MenuTriggerProps) {
  if (menu.openOn === MENU_OPEN_ON.longPress) {
    const onLongPress = () => {
      getHaptics().medium();
      ignoreRelease();
      onOpenAt(null);
    };

    return menu.trigger({ onLongPress });
  }

  return menu.trigger(popoverTriggerProps(POPUP_KIND.menu, isOpen, () => onOpenAt(null)));
}

export function MenuTrigger(props: MenuTriggerProps) {
  const { menu, onOpenAt } = props;
  const isContextMenu = menu.openOn === MENU_OPEN_ON.longPress;

  return (
    <PopoverTriggerArea
      triggerRef={props.triggerRef}
      triggerID={props.triggerID}
      cardTestID={menu.testID}
      isWide={isContextMenu}
      style={[isContextMenu && heldStyle(), menu.triggerStyle]}
      handlers={isContextMenu ? contextMenuProps(onOpenAt) : undefined}
    >
      {renderTrigger(props)}
    </PopoverTriggerArea>
  );
}
