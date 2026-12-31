import { useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { CODE_LENGTH, isCodeAccepted } from './codeService';

export const STEP = { entering: 'entering', checking: 'checking', accepted: 'accepted' } as const;

export type Step = (typeof STEP)[keyof typeof STEP];

const WRONG_CODE = 'This code is not correct. Check the message and try again.';

export function useVerification(resendAfterMs: number) {
  const [step, setStep] = useState<Step>(STEP.entering);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();
  const [messageNumber, setMessageNumber] = useState(0);
  /* A point in time, not a number of ticks: it stays right while the app is in the background. */
  const [resendAt, setResendAt] = useState(() => Date.now() + resendAfterMs);
  const [canResend, setCanResend] = useState(false);
  const isBusy = useRef(false);

  /* The field stays enabled during the check: a disabled field would lose the focus. */
  const change = (next: string) => {
    if (isBusy.current) {
      return;
    }

    setCode(next);
    setError(undefined);
  };

  const verify = async (entered: string) => {
    if (isBusy.current || entered.length < CODE_LENGTH) {
      return;
    }

    isBusy.current = true;
    setStep(STEP.checking);

    const isAccepted = await isCodeAccepted(entered, messageNumber);

    isBusy.current = false;

    if (isAccepted) {
      Keyboard.dismiss();
    }

    setStep(isAccepted ? STEP.accepted : STEP.entering);
    setError(isAccepted ? undefined : WRONG_CODE);
  };

  const resend = () => {
    setMessageNumber((current) => current + 1);
    setResendAt(Date.now() + resendAfterMs);
    setCanResend(false);
    change('');
  };

  return {
    step,
    code,
    error,
    messageNumber,
    resendAt,
    canResend,
    change,
    verify,
    resend,
    allowResend: () => setCanResend(true),
  };
}

export type Verification = ReturnType<typeof useVerification>;
