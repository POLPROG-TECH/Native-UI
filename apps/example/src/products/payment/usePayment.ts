import { useState } from 'react';
import { answer } from '../shared/simulatedService';
import { ACCOUNT, ACCOUNTS, centsOf, CONTACTS, typeKey, type AccountId } from './payment';

export const STEP = {
  amount: 'amount',
  review: 'review',
  sending: 'sending',
  sent: 'sent',
} as const;

export type Step = (typeof STEP)[keyof typeof STEP];

const FIRST_CONTACT = 'ada';

export function usePayment() {
  const [step, setStep] = useState<Step>(STEP.amount);
  const [contactId, setContactId] = useState(FIRST_CONTACT);
  const [accountId, setAccountId] = useState<AccountId>(ACCOUNT.daily);
  const [amount, setAmount] = useState('');
  const cents = centsOf(amount);

  const send = async () => {
    setStep(STEP.sending);
    await answer(null);
    setStep(STEP.sent);
  };

  const startAgain = () => {
    setAmount('');
    setStep(STEP.amount);
  };

  return {
    step,
    amount,
    cents,
    accountId,
    contact: CONTACTS.find(({ id }) => id === contactId),
    isAffordable: cents <= ACCOUNTS[accountId].cents,
    chooseContact: setContactId,
    chooseAccount: setAccountId,
    setAmount,
    type: (key: string) => setAmount((current) => typeKey(current, key)),
    review: () => setStep(STEP.review),
    edit: () => setStep(STEP.amount),
    send,
    startAgain,
  };
}

export type Payment = ReturnType<typeof usePayment>;
