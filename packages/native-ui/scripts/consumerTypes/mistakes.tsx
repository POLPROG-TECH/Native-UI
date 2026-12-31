/* Mistakes TypeScript has to catch. A line that compiles fails this check. */
import { Badge, Box, Button, Select, Switch, Text, VStack } from '@polprog/native-ui';

const ignore = () => undefined;
const SIZES = [{ value: 's', label: 'S' }];

export const mistakes = [
  // @ts-expect-error a variant that does not exist
  <Button key="variant" title="Save" variant="huge" onPress={ignore} />,
  // @ts-expect-error `Switch` reports a boolean
  <Switch key="callback" value onValueChange={(next: string) => next} />,
  // @ts-expect-error a spacing token that does not exist
  <VStack key="gap" gap="gigantic" />,
  // @ts-expect-error a badge variant that does not exist
  <Badge key="badge" label="New" variant="purple" />,
  // @ts-expect-error a text variant that does not exist
  <Text key="text" variant="shouting" />,
  // @ts-expect-error a spacing token that does not exist
  <Box key="box" p="gigantic" />,
  // @ts-expect-error the value of `Select` is one of its options
  <Select key="select" label="Size" options={SIZES} value={3} onChange={ignore} />,
];
