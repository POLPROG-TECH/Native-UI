import { Badge, Button, Card, HStack, ProgressBar, Text, VStack } from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import { usePreviewCopy } from './previewCopy';
import { sideBySide } from './sideBySide';
import type { PreviewState } from './usePreviewState';

const CURRENCY = 'EUR';

function amountText(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function GoalCard({ state }: { state: PreviewState }) {
  const copy = usePreviewCopy();

  return (
    <Card elevation="md">
      <VStack gap="md">
        <HStack justify="space-between" align="center" gap="sm">
          <Text variant="label" color="textSecondary" style={styles.goal}>
            {copy.goal}
          </Text>
          <Badge variant="success" label={copy.goalState} />
        </HStack>
        <VStack gap="xs">
          <Text variant="displayMedium">{amountText(state.savedAmount, copy.locale)}</Text>
          <Text variant="bodySmall" color="textSecondary">
            {copy.savedOf}
          </Text>
        </VStack>
        <ProgressBar value={state.saved} accessibilityLabel={copy.progressLabel} />
        <HStack gap="sm" wrap>
          <Button title={copy.addMoney} onPress={state.addMoney} glow style={sideBySide.button} />
          <Button
            title={copy.details}
            variant="secondary"
            onPress={() => undefined}
            style={sideBySide.button}
          />
        </HStack>
      </VStack>
    </Card>
  );
}

const styles = StyleSheet.create({
  goal: { flexShrink: 1 },
});
