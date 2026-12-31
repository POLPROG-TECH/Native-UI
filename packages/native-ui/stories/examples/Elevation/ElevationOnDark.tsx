import { View } from 'react-native';
import { Text, useTheme, VStack, type Elevation } from '@polprog/native-ui';

const FLAT: Elevation = 'none';

const elevationLevels: Array<{ name: Elevation; desc: string }> = [
  { name: FLAT, desc: 'No shadow - flat surfaces' },
  { name: 'sm', desc: 'Subtle - cards, inputs' },
  { name: 'md', desc: 'Medium - elevated cards, dropdowns' },
  { name: 'lg', desc: 'Large - modals, floating elements' },
  { name: 'xl', desc: 'Extra large - toasts, popovers' },
];

const ElevationTile = ({ level, desc }: { level: Elevation; desc: string }) => {
  const theme = useTheme();
  const shadow = theme.elevation[level];

  return (
    <View style={{ width: 180 }}>
      <View
        style={[
          {
            height: 96,
            borderRadius: theme.borderRadius.md,
            backgroundColor: theme.colors.surface,
            borderWidth: level === FLAT ? 1 : 0,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
          },
          shadow,
        ]}
      >
        <Text variant="h3" color="primary">
          {level}
        </Text>
      </View>
      <Text variant="label">elevation.{level}</Text>
      <Text variant="caption" color="textSecondary">
        {desc}
      </Text>
    </View>
  );
};

export function ElevationOnDarkExample() {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.surfaceSecondary,
        padding: 24,
        borderRadius: theme.borderRadius.lg,
      }}
    >
      <VStack gap="md">
        <Text variant="body" color="textSecondary">
          On darker surfaces, shadows fall off quickly. Combine with a border or a surface-tint
          step.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
          {elevationLevels.map((level) => (
            <ElevationTile key={level.name} level={level.name} desc={level.desc} />
          ))}
        </View>
      </VStack>
    </View>
  );
}
