import { Chip, HeaderBar, ScreenContainer, useTheme } from '@polprog/native-ui';
import { createElement, useMemo, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useAndroidBack } from '../products/shared/useAndroidBack';
import { FormScrollView } from '../shared/FormScrollView';
import { componentOfExample, type Example, type ExampleGroup } from './exampleGroups';

interface ExamplePickerProps {
  examples: ReadonlyArray<Example>;
  chosen: Example;
  onChoose: (example: Example) => void;
}

function ExamplePicker({ examples, chosen, onChoose }: ExamplePickerProps) {
  const { spacing } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.picker}
      contentContainerStyle={{ gap: spacing.sm, padding: spacing.lg }}
    >
      {examples.map((example) => (
        <Chip
          key={example.id}
          label={example.title}
          selected={example.id === chosen.id}
          onPress={() => onChoose(example)}
          testID={`example-choice-${example.title}`}
        />
      ))}
    </ScrollView>
  );
}

function ExampleStage({ example }: { example: Example }) {
  const Content = useMemo(() => componentOfExample(example), [example]);

  return Content ? createElement(Content) : null;
}

interface ExampleScreenProps {
  group: ExampleGroup;
  onBack: () => void;
}

export function ExampleScreen({ group, onBack }: ExampleScreenProps) {
  const { spacing } = useTheme();
  const [first] = group.examples;
  const [chosen, setChosen] = useState(first);

  useAndroidBack(onBack);

  if (!chosen) {
    return null;
  }

  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false} testID="example">
      <HeaderBar
        title={group.name}
        onBack={onBack}
        style={{ paddingHorizontal: spacing.lg }}
        backTestID="example-back"
      />
      {group.examples.length > 1 ? (
        <ExamplePicker examples={group.examples} chosen={chosen} onChoose={setChosen} />
      ) : null}
      <FormScrollView contentContainerStyle={[styles.stage, { padding: spacing.lg }]}>
        <ExampleStage key={chosen.id} example={chosen} />
      </FormScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  picker: {
    flexGrow: 0,
  },
  stage: {
    flexGrow: 1,
  },
});
