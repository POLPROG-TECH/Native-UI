import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  useWindowDimensions,
  type FlatList,
  type FlatListProps,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import { useTheme } from '../../theme';
import { CHOICE_ROLE, type ChoiceRole } from '../selection/choiceRole';
import { RowOffsets, type MeasuredRow } from './RowOffsets';
import { SEPARATOR_HEIGHT } from './selectStyles';
import type { SelectOption } from './types';

const ROWS_ABOVE_CHOICE = 2;

/**
 * The first child of the list is the space for rows not drawn yet, so it cannot
 * be the one to hold on to.
 */
const HOLD_VISIBLE_ROWS = { minIndexForVisible: 1 };

interface OpenedListProps<T extends string> {
  options: ReadonlyArray<SelectOption<T>>;
  selectedValues: ReadonlyArray<string>;
  optionRole: ChoiceRole;
  query: string;
  maxHeight: number;
}

interface OpenedList {
  placement: Pick<
    FlatListProps<MeasuredRow>,
    'initialScrollIndex' | 'getItemLayout' | 'maintainVisibleContentPosition' | 'onScroll'
  >;
  onRowLayout?: (value: string, height: number) => void;
}

function useUsualRowHeight(optionRole: ChoiceRole): number {
  const { typography, components } = useTheme();
  const { fontScale } = useWindowDimensions();
  const { optionIconSize, optionMinHeight, optionPaddingVertical } = components.select;
  const markSize = optionRole === CHOICE_ROLE.checkbox ? components.checkbox.sm.size : 0;
  const content = Math.max(typography.body.lineHeight * fontScale, optionIconSize, markSize);

  return Math.max(optionMinHeight, content + 2 * optionPaddingVertical) + SEPARATOR_HEIGHT;
}

function useRowOffsets(optionRole: ChoiceRole) {
  const usualHeight = useUsualRowHeight(optionRole);

  return useMemo(() => {
    const offsets = new RowOffsets(usualHeight);

    return {
      getItemLayout: (rows: ArrayLike<MeasuredRow> | null | undefined, index: number) =>
        offsets.layoutOf(rows ?? [], index),
      onRowLayout: (value: string, height: number) =>
        offsets.measure(value, height + SEPARATOR_HEIGHT),
    };
  }, [usualHeight]);
}

/**
 * A list that may fit on the screen opens at the top: React Native draws the
 * rows above the start only after a scroll, which would never come.
 */
function startIndexOf<T extends string>(props: OpenedListProps<T>, rowMinHeight: number): number {
  const { options, selectedValues, maxHeight } = props;

  if (options.length * rowMinHeight <= maxHeight) {
    return 0;
  }

  const selected = new Set<string>(selectedValues);

  return Math.max(0, options.findIndex(({ value }) => selected.has(value)) - ROWS_ABOVE_CHOICE);
}

/**
 * The start is dropped after the first scroll: with it, the first rows are not
 * drawn when the user gets back to them.
 */
export function useOpenAtChoice<T extends string>(props: OpenedListProps<T>): OpenedList {
  const { optionMinHeight } = useTheme().components.select;
  const [startIndex] = useState(() => startIndexOf(props, optionMinHeight));
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isSearched, setIsSearched] = useState(false);
  const { getItemLayout, onRowLayout } = useRowOffsets(props.optionRole);

  useAdjustOnChange(props.query, () => setIsSearched(true));

  const onScroll = useCallback(({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (nativeEvent.contentOffset.y > 0) {
      setHasScrolled(true);
    }
  }, []);

  if (startIndex === 0) {
    return { placement: {} };
  }

  return {
    placement: {
      initialScrollIndex: hasScrolled || isSearched ? undefined : startIndex,
      getItemLayout,
      maintainVisibleContentPosition: isSearched ? undefined : HOLD_VISIBLE_ROWS,
      onScroll,
    },
    onRowLayout,
  };
}

export function useTopOfNewQuery(query: string): RefObject<FlatList | null> {
  const listRef = useRef<FlatList>(null);
  const shownQueryRef = useRef(query);

  useEffect(() => {
    if (shownQueryRef.current === query) {
      return;
    }

    shownQueryRef.current = query;
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [query]);

  return listRef;
}
