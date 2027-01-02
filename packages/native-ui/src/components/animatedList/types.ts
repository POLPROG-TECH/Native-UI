import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface AnimatedListProps<T> {
  data: ReadonlyArray<T>;
  /** Tells the rows apart, so it has to stay the same while the row exists. */
  keyExtractor: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  /** Space between the rows. @default theme.components.animatedList.gap */
  gap?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
