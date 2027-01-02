import { useState } from 'react';
import { useTheme } from '../../theme';
import { isWeb } from '../../utils/platform';
import { MenuFocus } from './MenuFocus';
import { firstEnabled, MENU_KEY, rowForKey } from './menuKeys';
import { TypedWord } from './TypedWord';
import type { MenuItem } from './types';

interface MenuKey {
  key: string;
  repeat?: boolean;
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
}

interface MenuKeyEvent {
  nativeEvent: MenuKey;
  preventDefault: () => void;
  stopPropagation: () => void;
}

interface MenuCursorOptions {
  items: ReadonlyArray<MenuItem>;
  onSelect: (item: MenuItem) => void;
  onClose: () => void;
}

/** One highlighted row, whether the mouse or the keyboard has put it there. */
export interface MenuCursor {
  activeIndex: number | null;
  /** The row that takes the focus when the menu opens. */
  tabStop: number | null;
  focus: MenuFocus;
  highlight: (index: number) => void;
  release: (index: number) => void;
}

const NO_ROW = -1;

function hasModifier({ altKey, ctrlKey, metaKey }: MenuKey): boolean {
  return altKey === true || ctrlKey === true || metaKey === true;
}

function useCursor(items: ReadonlyArray<MenuItem>): MenuCursor {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [focus] = useState(() => new MenuFocus());

  return {
    activeIndex,
    tabStop: activeIndex ?? firstEnabled(items),
    focus,
    highlight: setActiveIndex,
    release: (index) => setActiveIndex((active) => (active === index ? null : active)),
  };
}

function useTypedRow(items: ReadonlyArray<MenuItem>) {
  const { searchResetMs } = useTheme().components.menu;
  const [typedWord] = useState(() => new TypedWord());

  return (letter: string, current: number | null) => {
    typedWord.add(letter, searchResetMs);

    return typedWord.find(items, current);
  };
}

/** @returns Whether the menu knows the key. */
function useKeyHandler(cursor: MenuCursor, { items, onSelect, onClose }: MenuCursorOptions) {
  const findTyped = useTypedRow(items);
  const { activeIndex, focus, highlight } = cursor;

  /** A key still held down from opening the menu must not choose its first row. */
  const choose = (isRepeated: boolean) => {
    const item = items[activeIndex ?? focus.focusedRow ?? NO_ROW];

    if (item && !isRepeated) {
      onSelect(item);
    }
  };

  const commands: Partial<Record<string, (isRepeated: boolean) => void>> = {
    [MENU_KEY.tab]: onClose,
    [MENU_KEY.enter]: choose,
    [MENU_KEY.space]: choose,
  };

  return ({ key, repeat = false }: MenuKey): boolean => {
    const command = commands[key];
    const isTyped = key.length === 1;

    if (command) {
      command(repeat);

      return true;
    }

    const next = isTyped ? findTyped(key, activeIndex) : rowForKey(key, items, activeIndex);

    if (next !== null) {
      highlight(next);
      focus.focusRow(next);
    }

    return isTyped || next !== null;
  };
}

/**
 * The keys are taken before they reach a row: `Pressable` answers Enter when it
 * is let go, and knows nothing about Space in a menu.
 */
export function useMenuCursor(options: MenuCursorOptions) {
  const cursor = useCursor(options.items);
  const handleKey = useKeyHandler(cursor, options);

  const onKeyDownCapture = (event: MenuKeyEvent) => {
    if (hasModifier(event.nativeEvent) || !handleKey(event.nativeEvent)) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
  };

  return {
    cursor,
    menuProps: {
      ref: cursor.focus.setMenu,
      ...(isWeb() ? { tabIndex: -1 as const, onKeyDownCapture } : {}),
    },
  };
}
