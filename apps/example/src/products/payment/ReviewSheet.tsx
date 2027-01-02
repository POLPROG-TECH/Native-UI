import {
  BottomSheet,
  Button,
  Heading,
  SegmentedControl,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { formatMoney } from '../shared/money';
import { ACCOUNT, ACCOUNTS, type AccountId, type Contact } from './payment';
import { ReceiptRows } from './ReceiptRows';
import { STEP, type Payment } from './usePayment';

const ACCOUNT_OPTIONS = Object.values(ACCOUNT).map((value) => ({
  value,
  label: ACCOUNTS[value].name,
}));

interface ReviewSheetProps {
  payment: Payment;
  contact: Contact;
}

export function ReviewSheet({ payment, contact }: ReviewSheetProps) {
  const { step, cents, accountId, isAffordable, chooseAccount, edit, send } = payment;
  const { locale } = useTheme();
  const isSending = step === STEP.sending;
  const money = formatMoney(cents, locale);

  return (
    <BottomSheet
      visible={step === STEP.review || isSending}
      onClose={edit}
      dismissable={!isSending}
      testID="review"
    >
      <BottomSheet.Header>
        <Heading level={3}>Check the payment</Heading>
      </BottomSheet.Header>
      <BottomSheet.Body>
        <VStack gap="lg">
          <SegmentedControl<AccountId>
            accessibilityLabel="Pay from"
            options={ACCOUNT_OPTIONS}
            value={accountId}
            onChange={chooseAccount}
            disabled={isSending}
          />
          <ReceiptRows
            rows={[
              { label: 'To', value: contact.name },
              { label: 'Amount', value: money },
              { label: 'Fee', value: formatMoney(0, locale) },
              { label: 'Arrives', value: 'In a few seconds' },
            ]}
          />
          {isAffordable ? null : (
            <Text variant="bodySmall" color="error">
              There is not enough on this account.
            </Text>
          )}
        </VStack>
      </BottomSheet.Body>
      <BottomSheet.Footer layout="stacked">
        <Button
          title={`Pay ${money}`}
          loading={isSending}
          disabled={!isAffordable || isSending}
          onPress={() => void send()}
          testID="pay"
        />
      </BottomSheet.Footer>
    </BottomSheet>
  );
}
