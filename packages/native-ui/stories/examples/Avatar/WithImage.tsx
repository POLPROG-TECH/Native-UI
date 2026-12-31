import { Avatar, HStack, Text, VStack } from '@polprog/native-ui';

/* Inline images keep the example offline. An app usually passes `{ uri: 'https://...' }`. */
const INDIGO_PORTRAIT =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAGFBMVEXH0v60vPehpu+OkOh8euBpZNlWTtFDOMrMdZNbAAAA4klEQVR42u2TvQvCMBDFYw26iihdFURXJ7tWl84u7SpKcbW29f59P0NMk3cRwUHxrfejvbx7T4i/vlb9MTsOEqJqxAAZXVTjeUg3FWjeood6AOgoYAOASAElAPYKOHlWQEu0NTB3AlID8YeAQAPgHBrgTsWda6aAIwAkv6P+Bw6E9HxAiOl1vuVCOUnz1e83c5AS5Us8X9yd3Ik3ezHUgVl7EufOXPQMlGxt3NUJTaDAzQX9ldRQjBKNkp01gZoxwWWFtAFzia4NHLCNLjMTG6g4m2yryCHPK813egHpAuLXgDPtJv4CJO43kQAAAABJRU5ErkJggg==';
const GREEN_PORTRAIT =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAGFBMVEWn89CQ4b940K1hvpxKrYszm3obimgEeFdnkI8UAAAA4klEQVR42u2TvQvCMBDFYw26iihdFURXJ7tWl84u7SpKcbW29f59P0NMk3cRwUHxrfejvbx7T4i/vlb9MTsOEqJqxAAZXVTjeUg3FWjeood6AOgoYAOASAElAPYKOHlWQEu0NTB3AlID8YeAQAPgHBrgTsWda6aAIwAkv6P+Bw6E9HxAiOl1vuVCOUnz1e83c5AS5Us8X9yd3Ik3ezHUgVl7EufOXPQMlGxt3NUJTaDAzQX9ldRQjBKNkp01gZoxwWWFtAFzia4NHLCNLjMTG6g4m2yryCHPK813egHpAuLXgDPtJv4CJO43kQAAAABJRU5ErkJggg==';

export function AvatarWithImage() {
  return (
    <VStack gap="md">
      <Text variant="caption" color="textTertiary">
        When source is provided, the image is shown. If it fails to load, initials are displayed.
      </Text>
      <HStack gap="md" align="center">
        <Avatar source={{ uri: INDIGO_PORTRAIT }} size="lg" accessibilityLabel="User 1" />
        <Avatar source={{ uri: GREEN_PORTRAIT }} size="lg" accessibilityLabel="User 2" />
        <Avatar initials="FB" color="#EF4444" size="lg" accessibilityLabel="Fallback" />
      </HStack>
    </VStack>
  );
}
