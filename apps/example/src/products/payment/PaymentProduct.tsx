import { Button, Chip, HStack, useTheme, VStack } from '@polprog/native-ui';
import { ScrollView } from 'react-native';
import { FlowFrame } from '../shared/FlowFrame';
import type { ProductProps } from '../shared/productProps';
import { AmountDisplay } from './AmountDisplay';
import { AmountPad } from './AmountPad';
import { QUICK_AMOUNTS, type Contact } from './payment';
import { PaymentSent } from './PaymentSent';
import { RecipientCard } from './RecipientCard';
import { ReviewSheet } from './ReviewSheet';
import { STEP, usePayment, type Payment } from './usePayment';

function AmountForm({ payment, contact }: { payment: Payment; contact: Contact }) {
  const { amount, setAmount, chooseContact, type } = payment;
  const { spacing } = useTheme();

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        gap: spacing.lg,
        justifyContent: 'space-between',
        paddingHorizontal: spacing.lg,
      }}
    >
      <RecipientCard contact={contact} onChoose={chooseContact} />
      <AmountDisplay payment={payment} />
      <VStack gap="md">
        <HStack gap="sm" justify="center">
          {QUICK_AMOUNTS.map((quick) => (
            <Chip
              key={quick}
              label={quick}
              selected={quick === amount}
              onPress={() => setAmount(quick)}
              testID={`quick-${quick}`}
            />
          ))}
        </HStack>
        <AmountPad onKey={type} />
      </VStack>
    </ScrollView>
  );
}

/** No money moves: people, accounts and the bank are made up on the device. */
export function PaymentProduct({ onBack }: ProductProps) {
  const payment = usePayment();
  const { step, contact, cents, isAffordable, review } = payment;

  if (!contact) {
    return null;
  }

  if (step === STEP.sent) {
    return (
      <FlowFrame onBack={onBack}>
        <PaymentSent payment={payment} contact={contact} />
      </FlowFrame>
    );
  }

  return (
    <FlowFrame
      title="Send money"
      onBack={onBack}
      footer={
        <Button
          title="Continue"
          disabled={cents === 0 || !isAffordable}
          onPress={review}
          testID="continue"
        />
      }
    >
      <AmountForm payment={payment} contact={contact} />
      <ReviewSheet payment={payment} contact={contact} />
    </FlowFrame>
  );
}
