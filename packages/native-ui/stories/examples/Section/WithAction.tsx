import { useState } from 'react';
import { Button, Card, Section, Text } from '@polprog/native-ui';

export function SectionWithAction() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <Section
        title="Recent Entries"
        action={
          <Button
            title="See All"
            variant="ghost"
            size="sm"
            onPress={() => setLastAction('See All')}
          />
        }
        style={{ maxWidth: 400 }}
      >
        <Card>
          <Text variant="body" color="textSecondary">
            List of recent entries...
          </Text>
        </Card>
      </Section>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}
