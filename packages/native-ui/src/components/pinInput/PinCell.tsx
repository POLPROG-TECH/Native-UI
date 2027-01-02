import { useState } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { MOTION_KIND } from '../../tokens/motion';
import { PinCaret, PinRing } from './PinFocus';
import { PIN_CELL_STATE, type PinCellState } from './pinValue';

export interface PinCellProps {
  digit: string;
  state: PinCellState;
  secure: boolean;
  invalid: boolean;
}

function cellStyle(theme: Theme, invalid: boolean): ViewStyle {
  const tokens = theme.components.pinInput;

  return {
    width: tokens.cellWidth,
    height: tokens.cellHeight,
    borderRadius: tokens.cellRadius,
    borderWidth: tokens.cellBorderWidth,
    borderColor: invalid ? theme.colors.error : theme.colors.border,
    backgroundColor: theme.colors.surface,
  };
}

function SecureDot() {
  const theme = useTheme();
  const size = theme.components.pinInput.secureDotSize;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: theme.colors.textPrimary,
      }}
    />
  );
}

interface PinDigitProps extends Pick<PinCellProps, 'digit' | 'secure'> {
  /** The digits the field came with are just there; only the typed ones pop up. */
  popsUp: boolean;
}

function PinDigit({ digit, secure, popsUp }: PinDigitProps) {
  const theme = useTheme();
  const { digitVariant, digitDurationMs } = theme.components.pinInput;
  const progress = useTransition(1, {
    durationMs: digitDurationMs,
    spring: MOTION_KIND.pop,
    from: popsUp ? 0 : 1,
  });
  const popStyle = useAnimatedStyle(
    () => ({ opacity: Math.min(1, progress.get()), transform: [{ scale: progress.get() }] }),
    [progress],
  );

  return (
    <Animated.View style={popStyle}>
      {secure ? (
        <SecureDot />
      ) : (
        <Text style={[theme.typography[digitVariant], { color: theme.colors.textPrimary }]}>
          {digit}
        </Text>
      )}
    </Animated.View>
  );
}

export function PinCell({ digit, state, secure, invalid }: PinCellProps) {
  const theme = useTheme();
  const [wasTyped, setWasTyped] = useState(false);
  const isActive = state === PIN_CELL_STATE.active;

  useAdjustOnChange(digit, () => setWasTyped(true));

  return (
    <View style={[styles.cell, cellStyle(theme, invalid)]}>
      <PinRing isShown={isActive} invalid={invalid} />
      {digit ? <PinDigit key={digit} digit={digit} secure={secure} popsUp={wasTyped} /> : null}
      {isActive && !digit ? <PinCaret /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
