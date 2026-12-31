import { useState } from 'react';
import { Countdown, type CountdownProps } from '@polprog/native-ui';

const TWO_HOURS_FIFTEEN_MS = (2 * 60 + 15) * 60 * 1000;

export function CountdownPlayground(props: Partial<CountdownProps>) {
  const [target] = useState(() => new Date(Date.now() + TWO_HOURS_FIFTEEN_MS));

  return (
    <Countdown
      to={target}
      format="auto"
      tickMs={1000}
      variant="body"
      color="textPrimary"
      {...props}
    />
  );
}
