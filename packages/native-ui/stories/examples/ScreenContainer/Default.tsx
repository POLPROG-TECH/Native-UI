import { View } from 'react-native';
import { Card, Heading, ScreenContainer, Text, useTheme, VStack } from '@polprog/native-ui';

export function ScreenContainerDefault() {
  const theme = useTheme();

  return (
    <View
      style={{
        height: 500,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      <ScreenContainer>
        <VStack gap="lg">
          <Heading level={1}>Dashboard</Heading>
          <Card>
            <VStack gap="sm">
              <Text variant="h2">Welcome Back</Text>
              <Text variant="body" color="textSecondary">
                Your screen content goes here.
              </Text>
            </VStack>
          </Card>
          <Card>
            <Text variant="body">Another card section</Text>
          </Card>
        </VStack>
      </ScreenContainer>
    </View>
  );
}
