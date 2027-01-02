import { HStack, Text, useTheme, VStack } from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { CURRENCY, decimalSeparator, formatMoney } from '../shared/money';
import { useAllowedMotion } from '../shared/useAllowedMotion';
import { ACCOUNTS, PAD_KEY } from './payment';
import type { Payment } from './usePayment';

const NOTHING = '0';

function useBalanceNote({ accountId, isAffordable }: Payment) {
  const { locale } = useTheme();
  const { name, cents } = ACCOUNTS[accountId];
  const balance = `${formatMoney(cents, locale)} on ${name}`;

  return isAffordable ? balance : `Only ${balance}`;
}

/** Every digit comes in by itself and the ones before it make room. */
export function AmountDisplay({ payment }: { payment: Payment }) {
  const { amount, cents, isAffordable } = payment;
  const { duration, locale } = useTheme();
  const note = useBalanceNote(payment);
  const entering = useAllowedMotion(FadeInDown.duration(duration.normal));
  const layout = useAllowedMotion(LinearTransition.duration(duration.normal));
  const digits = [...(amount || NOTHING)];
  const color = amount ? 'textPrimary' : 'textTertiary';

  return (
    <VStack gap="xs" align="center">
      <HStack
        accessible
        role="status"
        accessibilityLabel={`Amount, ${formatMoney(cents, locale)}`}
        accessibilityLiveRegion="polite"
        align="baseline"
        gap="sm"
        testID="amount"
      >
        <HStack style={styles.number}>
          {digits.map((digit, index) => (
            <Animated.View
              key={`${index}-${digit}`}
              entering={amount ? entering : undefined}
              layout={layout}
            >
              <Text variant="displayLarge" color={color} style={styles.digit}>
                {digit === PAD_KEY.separator ? decimalSeparator(locale) : digit}
              </Text>
            </Animated.View>
          ))}
        </HStack>
        <Text variant="h2" color="textSecondary">
          {CURRENCY.code}
        </Text>
      </HStack>
      <Text variant="bodySmall" color={isAffordable ? 'textSecondary' : 'error'} testID="balance">
        {note}
      </Text>
    </VStack>
  );
}

const styles = StyleSheet.create({
  digit: {
    fontVariant: ['tabular-nums'],
  },
  /* Digits run from left to right in every language. */
  number: {
    direction: 'ltr',
  },
});
