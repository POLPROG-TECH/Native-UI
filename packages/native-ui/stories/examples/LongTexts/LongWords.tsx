import { Button, EmptyState, HStack, StatTile, VStack } from '@polprog/native-ui';

const ignore = () => undefined;

export function LongTextsLongWords() {
  return (
    <VStack gap="md" style={{ width: 288 }} testID="narrow-column">
      <HStack gap="sm" align="stretch">
        <StatTile label="Höchstgeschwindigkeit" value="42" caption="Kilometer" />
        <StatTile label="Zeit" value="58" caption="Trainingsminuten" />
        <StatTile label="Durchschnitt" value="24" caption="Stundenkilometer" />
      </HStack>
      <EmptyState
        title="Geschwindigkeitsaufzeichnungen"
        message="Noch keine Trainingsaufzeichnungen."
        action={<Button title="Geschwindigkeitsaufzeichnung jetzt starten" onPress={ignore} />}
      />
    </VStack>
  );
}
