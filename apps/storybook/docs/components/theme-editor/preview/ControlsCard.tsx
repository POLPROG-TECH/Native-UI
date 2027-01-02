import { Card, HStack, Slider, Switch, Text, VStack } from '@polprog/native-ui';
import { FULL_PERCENT } from '../editorConfig';
import { usePreviewCopy } from './previewCopy';
import type { PreviewState } from './usePreviewState';

const percent = (value: number) => `${Math.round(value)}%`;

export function ControlsCard({ state }: { state: PreviewState }) {
  const copy = usePreviewCopy();

  return (
    <Card>
      <VStack gap="md">
        <Switch
          value={state.hasAlerts}
          onValueChange={state.setHasAlerts}
          label={copy.alerts}
          subtitle={copy.alertsHint}
        />
        <VStack gap="xs">
          <HStack justify="space-between">
            <Text variant="label">{copy.limit}</Text>
            <Text variant="label" color="textSecondary">
              {percent(state.limit)}
            </Text>
          </HStack>
          <Slider
            accessibilityLabel={copy.limit}
            value={state.limit}
            onValueChange={state.setLimit}
            maximumValue={FULL_PERCENT}
            step={1}
            formatValue={percent}
          />
        </VStack>
      </VStack>
    </Card>
  );
}
