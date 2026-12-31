import { Box, ListItem, ListSection, SectionLabel } from '@polprog/native-ui';

export function SectionLabelWithinSettingsGroup() {
  return (
    <Box bg="background" p="md">
      <SectionLabel>Account</SectionLabel>
      <ListSection>
        <ListItem title="Email" subtitle="me@example.com" />
        <ListItem title="Password" subtitle="Last changed 3 months ago" />
        <ListItem title="Two-factor auth" subtitle="Enabled" />
      </ListSection>
      <SectionLabel>Notifications</SectionLabel>
      <ListSection>
        <ListItem title="Push" subtitle="On" />
        <ListItem title="Email digest" subtitle="Weekly" />
      </ListSection>
    </Box>
  );
}
