import { Card, Section, Text, type SectionProps } from '@polprog/native-ui';

export function SectionPlayground(props: Partial<SectionProps>) {
  return (
    <Section title="Recent Entries" {...props} style={{ maxWidth: 400 }}>
      <Card>
        <Text variant="body" color="textSecondary">
          Section content
        </Text>
      </Card>
    </Section>
  );
}
