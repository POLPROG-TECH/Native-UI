import {
  Banner,
  Button,
  Countdown,
  EmptyState,
  Field,
  Heading,
  PinInput,
  SystemIcon,
  Text,
  VStack,
} from '@polprog/native-ui';
import { ProductFrame } from '../shared/ProductFrame';
import type { ProductProps } from '../shared/productProps';
import { CODE_LENGTH, codeOfMessage } from './codeService';
import { STEP, useVerification, type Verification } from './useVerification';

const RESEND_AFTER_MS = 30_000;

export interface VerificationProductProps extends ProductProps {
  resendAfterMs?: number;
}

function CodeForm({ verification }: { verification: Verification }) {
  const { step, code, error, change, verify } = verification;
  const isChecking = step === STEP.checking;

  return (
    <>
      <Field label="Code" error={error} style={{ marginBottom: 0 }}>
        {(controlProps) => (
          <PinInput
            {...controlProps}
            length={CODE_LENGTH}
            value={code}
            onChangeText={change}
            onComplete={verify}
            invalid={error !== undefined}
            testID="code"
          />
        )}
      </Field>
      <Button
        title="Verify"
        loading={isChecking}
        disabled={isChecking || code.length < CODE_LENGTH}
        onPress={() => verify(code)}
        testID="verify"
      />
    </>
  );
}

function ResendButton({ verification }: { verification: Verification }) {
  const { canResend, resendAt, allowResend, resend, step } = verification;

  if (!canResend) {
    return (
      <Countdown
        to={resendAt}
        onExpire={allowResend}
        renderLabel={(left) => `You can ask for a new code in ${left}`}
        testID="resend-countdown"
      />
    );
  }

  return (
    <Button
      title="Send a new code"
      variant="ghost"
      disabled={step === STEP.checking}
      onPress={resend}
      testID="resend"
    />
  );
}

function PhoneVerification({ resendAfterMs }: { resendAfterMs: number }) {
  const verification = useVerification(resendAfterMs);

  if (verification.step === STEP.accepted) {
    return (
      <EmptyState
        icon={({ color, size }) => <SystemIcon name="check" color={color} size={size} />}
        title="Number verified"
        message="Press Reset to start again."
        testID="verified"
      />
    );
  }

  return (
    <VStack gap="md">
      <Heading level={2}>Enter the code</Heading>
      <Text color="textSecondary">We sent it to +48 000 000 000.</Text>
      <Banner
        variant="warning"
        title="Simulated message"
        message={`Your code is ${codeOfMessage(verification.messageNumber)}`}
        testID="message"
      />
      <CodeForm verification={verification} />
      <ResendButton verification={verification} />
    </VStack>
  );
}

export function VerificationProduct(props: VerificationProductProps) {
  const { onBack, resendAfterMs = RESEND_AFTER_MS } = props;

  return (
    <ProductFrame
      title="Verification"
      note="No message is sent. The code appears on this screen instead."
      onBack={onBack}
    >
      <PhoneVerification resendAfterMs={resendAfterMs} />
    </ProductFrame>
  );
}
