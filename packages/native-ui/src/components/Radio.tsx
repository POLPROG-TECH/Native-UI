import React, { useCallback } from 'react';
import { StyleSheet, View, Pressable, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTheme } from '../theme';
import { getHaptics } from '../utils/haptics';
import { CHOICE_ROLE } from './selection/choiceRole';
import { SelectionLabel, useSelectionRow } from './selection/selectionRow';
import { useMarkMotion } from './selection/useMarkMotion';
import { accessibilityStateProps } from '../utils/accessibilityStateProps';

export interface RadioProps {
  /** Whether this radio option is selected */
  selected: boolean;
  /** Label text */
  label?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the root; the circle receives `{testID}-indicator`. */
  testID?: string;
}

function circle(diameter: number): ViewStyle {
  return { width: diameter, height: diameter, borderRadius: diameter / 2 };
}

function RadioIndicator({ selected, testID }: { selected: boolean; testID?: string }) {
  const { colors, components } = useTheme();
  const tokens = components.radio;
  const { fillStyle, mark } = useMarkMotion(selected, tokens);
  const dotStyle = useAnimatedStyle(() => ({ transform: [{ scale: mark.get() }] }), [mark]);
  const outline = { borderWidth: tokens.borderWidth, borderColor: colors.controlBorder };
  const fill = { inset: -tokens.borderWidth, backgroundColor: colors.primary };

  return (
    <View testID={testID} style={[circle(tokens.size), outline]}>
      <Animated.View
        testID={testID && selected ? `${testID}-fill` : undefined}
        style={[
          styles.fill,
          { borderRadius: tokens.size / 2 },
          fill,
          !selected && styles.empty,
          fillStyle,
        ]}
      >
        <Animated.View
          style={[circle(tokens.dotSize), { backgroundColor: colors.onPrimary }, dotStyle]}
        />
      </Animated.View>
    </View>
  );
}

function indicatorTestID(testID: string | undefined): string | undefined {
  return testID ? `${testID}-indicator` : undefined;
}

function PassiveRadio({ selected, accessibilityLabel, style, testID }: RadioProps) {
  return (
    <View
      testID={testID}
      {...accessibilityStateProps(CHOICE_ROLE.radio, { selected })}
      accessibilityLabel={accessibilityLabel}
      style={style}
    >
      <RadioIndicator selected={selected} testID={indicatorTestID(testID)} />
    </View>
  );
}

function InteractiveRadio({
  selected,
  label,
  onPress,
  accessibilityLabel,
  disabled = false,
  style,
  testID,
}: RadioProps) {
  const handlePress = useHapticPress(onPress);
  const { focusProps, rowStyle } = useSelectionRow(CHOICE_ROLE.radio, disabled, style);

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      {...focusProps}
      disabled={disabled}
      style={rowStyle}
      {...accessibilityStateProps(CHOICE_ROLE.radio, { selected, disabled })}
      accessibilityLabel={accessibilityLabel ?? label}
    >
      <RadioIndicator selected={selected} testID={indicatorTestID(testID)} />
      {label ? <SelectionLabel label={label} /> : null}
    </Pressable>
  );
}

/**
 * Radio button with optional label. Use within a group to allow single selection.
 * Without `onPress` and `label` it renders a non-interactive indicator, for
 * rows that own the press handling themselves.
 */
export const Radio = React.memo(function Radio(props: RadioProps) {
  if (!props.onPress && !props.label) {
    return <PassiveRadio {...props} />;
  }

  return <InteractiveRadio {...props} />;
});

function useHapticPress(onPress: (() => void) | undefined): () => void {
  return useCallback(() => {
    if (!onPress) {
      return;
    }

    getHaptics().light();
    onPress();
  }, [onPress]);
}

const styles = StyleSheet.create({
  fill: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    opacity: 0,
  },
});
