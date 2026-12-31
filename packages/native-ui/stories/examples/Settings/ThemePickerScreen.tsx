import { useState } from 'react';
import { View } from 'react-native';
import { ListHeader, ListItem, ListSection, Radio, VStack } from '@polprog/native-ui';

const PRESETS = [
  { id: 'indigo', label: 'Indigo', color: '#6366F1' },
  { id: 'ocean', label: 'Ocean', color: '#0EA5E9' },
  { id: 'emerald', label: 'Emerald', color: '#10B981' },
  { id: 'rose', label: 'Rose', color: '#F43F5E' },
  { id: 'amber', label: 'Amber', color: '#F59E0B' },
  { id: 'violet', label: 'Violet', color: '#8B5CF6' },
  { id: 'slate', label: 'Slate', color: '#64748B' },
] as const;

type PresetId = (typeof PRESETS)[number]['id'];

export function SettingsThemePickerScreen() {
  const [selectedPreset, setSelectedPreset] = useState<PresetId>('indigo');

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <ListHeader title="Appearance" />
      <ListSection title="Color Theme">
        {PRESETS.map(({ id, label, color }, index) => (
          <ListItem
            key={id}
            title={label}
            icon={
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: color }} />
            }
            trailing={
              <Radio
                selected={selectedPreset === id}
                onPress={() => setSelectedPreset(id)}
                accessibilityLabel={label}
              />
            }
            hideDivider={index === PRESETS.length - 1}
          />
        ))}
      </ListSection>
    </VStack>
  );
}
