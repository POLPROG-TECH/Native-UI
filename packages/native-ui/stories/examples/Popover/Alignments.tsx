import { Button, Popover, Text, VStack, type PopoverAlign } from '@polprog/native-ui';

const ALIGNMENTS: ReadonlyArray<{ align: PopoverAlign; title: string }> = [
  { align: 'start', title: 'Start' },
  { align: 'center', title: 'Center' },
  { align: 'end', title: 'End' },
];

export function PopoverAlignments() {
  return (
    <VStack gap="lg" align="center">
      {ALIGNMENTS.map(({ align, title }) => (
        <Popover
          key={align}
          align={align}
          trigger={(trigger) => <Button title={title} variant="secondary" {...trigger} />}
          style={{ width: 220 }}
          testID={`align-${align}`}
        >
          <Text variant="bodySmall">The card and the button line up here.</Text>
        </Popover>
      ))}
    </VStack>
  );
}
