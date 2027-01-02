import type { ReactNode, RefObject } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { ViewRef } from '../../utils/measureView';

interface PopoverTriggerAreaProps {
  triggerRef: RefObject<ViewRef | null>;
  triggerID: string;
  /** Takes the width of the parent. Otherwise the area is as large as the trigger. @default false */
  isWide?: boolean;
  /** Test ID of the card. */
  cardTestID: string | undefined;
  style: StyleProp<ViewStyle>;
  /** Handlers only a browser has. */
  handlers?: object;
  children: ReactNode;
}

/** The view that is measured: the button inside is smaller while a finger presses it. */
export function PopoverTriggerArea(props: PopoverTriggerAreaProps) {
  const { triggerRef, triggerID, cardTestID, isWide = false, style, handlers, children } = props;
  const area = (
    <View
      {...handlers}
      ref={triggerRef}
      nativeID={triggerID}
      testID={cardTestID ? `${cardTestID}-trigger` : undefined}
      style={[!isWide && styles.hugged, style]}
    >
      {children}
    </View>
  );

  /* The outer view follows `alignItems` of the parent, which `alignSelf` would overrule. */
  return isWide ? area : <View>{area}</View>;
}

const styles = StyleSheet.create({
  hugged: {
    alignSelf: 'flex-start',
  },
});
