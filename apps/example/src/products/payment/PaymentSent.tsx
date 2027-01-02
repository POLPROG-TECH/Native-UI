import { Button, Card, ConfettiOverlay, Heading, Text, useTheme, VStack } from '@polprog/native-ui';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { CheckBadge } from '../shared/CheckBadge';
import { formatMoney } from '../shared/money';
import { useAllowedMotion } from '../shared/useAllowedMotion';
import { ACCOUNTS, type Contact } from './payment';
import { ReceiptRows } from './ReceiptRows';
import type { Payment } from './usePayment';

const STAGGER_MS = 90;

/** The parts of the page come one after another. */
function Arriving({ order, children }: { order: number; children: ReactNode }) {
  const entering = useAllowedMotion(FadeInDown.delay(order * STAGGER_MS));

  return <Animated.View entering={entering}>{children}</Animated.View>;
}

export function PaymentSent({ payment, contact }: { payment: Payment; contact: Contact }) {
  const { colors, locale, spacing } = useTheme();
  const [isCelebrating, setCelebrating] = useState(true);
  const { cents, accountId, startAgain } = payment;

  return (
    <View style={[styles.screen, { padding: spacing.lg }]}>
      <VStack gap="xl" justify="center" flex={1}>
        <VStack gap="md" align="center">
          <CheckBadge fill={colors.success} ink={colors.onSuccess} />
          <Arriving order={1}>
            <Heading level={2} testID="sent">{`${formatMoney(cents, locale)} sent`}</Heading>
          </Arriving>
          <Arriving order={2}>
            <Text color="textSecondary">{`${contact.name} will see it in a few seconds.`}</Text>
          </Arriving>
        </VStack>
        <Arriving order={3}>
          <Card>
            <ReceiptRows
              rows={[
                { label: 'From', value: ACCOUNTS[accountId].name },
                { label: 'Date', value: '23 December 2026' },
                { label: 'Reference', value: 'Shared dinner' },
              ]}
            />
          </Card>
        </Arriving>
      </VStack>
      <Button title="Send another" variant="secondary" onPress={startAgain} testID="again" />
      <ConfettiOverlay visible={isCelebrating} onComplete={() => setCelebrating(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
