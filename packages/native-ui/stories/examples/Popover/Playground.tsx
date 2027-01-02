import { useState } from 'react';
import {
  Button,
  Checkbox,
  Heading,
  Popover,
  Text,
  VStack,
  type PopoverProps,
} from '@polprog/native-ui';

const STATUSES = ['Paid', 'Waiting', 'Overdue'];

export function PopoverPlayground(props: Pick<PopoverProps, 'placement' | 'align' | 'showArrow'>) {
  const [shown, setShown] = useState<ReadonlyArray<string>>(['Paid']);

  const toggle = (status: string, isShown: boolean) =>
    setShown((current) =>
      isShown ? [...current, status] : current.filter((other) => other !== status),
    );

  return (
    <VStack gap="sm">
      <Popover
        align="start"
        {...props}
        trigger={(trigger) => <Button title="Filters" variant="secondary" {...trigger} />}
        accessibilityLabel="Filters"
        style={{ width: 260 }}
        testID="filters"
      >
        {({ close }) => (
          <VStack gap="md">
            <Heading level={3}>Show invoices</Heading>
            <VStack gap="sm">
              {STATUSES.map((status) => (
                <Checkbox
                  key={status}
                  label={status}
                  checked={shown.includes(status)}
                  onChange={(isShown) => toggle(status, isShown)}
                />
              ))}
            </VStack>
            <Button title="Done" size="sm" onPress={close} />
          </VStack>
        )}
      </Popover>
      <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
        Shown: {shown.join(', ') || 'nothing'}
      </Text>
    </VStack>
  );
}
