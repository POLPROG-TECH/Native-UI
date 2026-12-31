import { useState } from 'react';
import { Button, HStack, Text, VStack } from '@polprog/native-ui';

export function ButtonLocalized() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="lg" wrap>
        {[
          { locale: 'English', save: 'Save changes', cancel: 'Cancel', danger: 'Delete account' },
          { locale: 'Polski', save: 'Zapisz zmiany', cancel: 'Anuluj', danger: 'Usuń konto' },
          {
            locale: 'Deutsch',
            save: 'Änderungen speichern',
            cancel: 'Abbrechen',
            danger: 'Konto löschen',
          },
        ].map((l) => (
          <VStack key={l.locale} gap="sm" style={{ minWidth: 220 }}>
            <Text variant="label" color="textSecondary">
              {l.locale}
            </Text>
            <Button title={l.save} onPress={() => setLastAction(l.save)} />
            <Button title={l.cancel} variant="ghost" onPress={() => setLastAction(l.cancel)} />
            <Button title={l.danger} variant="danger" onPress={() => setLastAction(l.danger)} />
          </VStack>
        ))}
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}
