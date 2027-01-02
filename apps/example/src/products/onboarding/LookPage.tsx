import {
  Button,
  Card,
  HStack,
  PressableScale,
  ProgressBar,
  SegmentedControl,
  Switch,
  SystemIcon,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { BRANDS, MODES, type Brand, type ChoicesProps, type Mode } from './onboarding';
import { PageWords } from './PageWords';

const SWATCH_SIZE = 48;
const SAMPLE_PROGRESS = 0.6;

interface SwatchProps {
  brand: Brand;
  isChosen: boolean;
  onChoose: () => void;
}

function Swatch({ brand, isChosen, onChoose }: SwatchProps) {
  const { borderRadius } = useTheme();

  return (
    <PressableScale
      onPress={onChoose}
      accessibilityRole="radio"
      accessibilityLabel={brand.name}
      accessibilityState={{ checked: isChosen }}
      aria-checked={isChosen}
      style={[styles.swatch, { backgroundColor: brand.color, borderRadius: borderRadius.full }]}
    >
      {isChosen ? <SystemIcon name="check" color="#FFFFFF" /> : null}
    </PressableScale>
  );
}

function Sample() {
  const [isOn, setOn] = useState(true);

  return (
    <Card>
      <VStack gap="md">
        <Switch label="Trip reminders" value={isOn} onValueChange={setOn} />
        <ProgressBar progress={SAMPLE_PROGRESS} accessibilityLabel="Savings" />
        <Button title="Add money" size="sm" onPress={() => setOn(true)} />
      </VStack>
    </Card>
  );
}

export function LookPage({ choices, onChange }: ChoicesProps) {
  const { brand, colorMode } = choices;

  return (
    <VStack gap="xl" justify="center" flex={1}>
      <PageWords title="Make it yours" text="One color sets the whole look, readable everywhere." />
      <HStack gap="md" justify="center" accessibilityRole="radiogroup" accessibilityLabel="Color">
        {BRANDS.map((item) => (
          <Swatch
            key={item.color}
            brand={item}
            isChosen={item.color === brand.color}
            onChoose={() => onChange({ brand: item })}
          />
        ))}
      </HStack>
      <SegmentedControl<Mode>
        accessibilityLabel="Light or dark"
        options={MODES}
        value={colorMode}
        onChange={(next) => onChange({ colorMode: next })}
      />
      <Sample />
    </VStack>
  );
}

const styles = StyleSheet.create({
  swatch: {
    alignItems: 'center',
    height: SWATCH_SIZE,
    justifyContent: 'center',
    width: SWATCH_SIZE,
  },
});
