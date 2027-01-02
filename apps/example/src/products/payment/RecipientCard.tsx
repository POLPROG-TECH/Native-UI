import { Avatar, Button, Card, HStack, Menu, Text, VStack } from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import { CONTACTS, type Contact } from './payment';

interface RecipientCardProps {
  contact: Contact;
  onChoose: (id: string) => void;
}

export function RecipientCard({ contact, onChoose }: RecipientCardProps) {
  return (
    <Card>
      <HStack gap="md" align="center">
        <Avatar initials={contact.initials} name={contact.name} />
        <VStack style={styles.words}>
          <Text variant="label">{contact.name}</Text>
          <Text variant="caption" color="textSecondary">
            {contact.detail}
          </Text>
        </VStack>
        <Menu
          title="Send to"
          align="end"
          testID="contacts"
          items={CONTACTS.map(({ id, name }) => ({
            id,
            label: name,
            selected: id === contact.id,
            onPress: () => onChoose(id),
          }))}
          trigger={(props) => <Button title="Change" variant="secondary" size="sm" {...props} />}
        />
      </HStack>
    </Card>
  );
}

const styles = StyleSheet.create({
  words: {
    flex: 1,
  },
});
