import {
  NativeUIProvider,
  ProgressBar,
  Text,
  useTheme,
  VStack,
  type NativeUIConfig,
} from '@polprog/native-ui';

type ProgressTokens = NonNullable<NonNullable<NativeUIConfig['components']>['progressBar']>;

function Upload({ track }: Pick<ProgressTokens, 'track'>) {
  const { colors, isDark } = useTheme();

  return (
    <NativeUIProvider
      config={{
        colorMode: isDark ? 'dark' : 'light',
        customAccent: colors.primary,
        components: { progressBar: { track } },
      }}
    >
      <ProgressBar value={0.6} accessibilityLabel={`Upload, ${track} track`} />
    </NativeUIProvider>
  );
}

export function ProgressBarTracks() {
  return (
    <VStack gap="lg">
      <VStack gap="xs">
        <Text variant="bodySmall">strong: the color of the track shows where it ends</Text>
        <Upload track="strong" />
      </VStack>
      <VStack gap="xs">
        <Text variant="bodySmall">soft: a light track with a dot at its end</Text>
        <Upload track="soft" />
      </VStack>
    </VStack>
  );
}
