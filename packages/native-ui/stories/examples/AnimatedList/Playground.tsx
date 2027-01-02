import { useState } from 'react';
import {
  AnimatedList,
  Box,
  Button,
  HStack,
  IconButton,
  ListItem,
  SystemIcon,
  VStack,
} from '@polprog/native-ui';

const TASKS = ['Water the plants', 'Pay the rent', 'Call the dentist', 'Book the train'];

export function AnimatedListPlayground() {
  const [tasks, setTasks] = useState(TASKS);
  const next = TASKS.find((task) => !tasks.includes(task));

  return (
    <Box style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <HStack gap="sm">
          <Button
            title="Add"
            disabled={next === undefined}
            onPress={() => setTasks(next === undefined ? tasks : [next, ...tasks])}
          />
          <Button
            title="Turn around"
            variant="outline"
            onPress={() => setTasks([...tasks].reverse())}
          />
        </HStack>
        <AnimatedList
          data={tasks}
          keyExtractor={(task) => task}
          renderItem={(task) => (
            <ListItem
              title={task}
              omitSpacing
              trailing={
                <IconButton
                  icon={<SystemIcon name="close" />}
                  accessibilityLabel={`Remove ${task}`}
                  onPress={() => setTasks(tasks.filter((other) => other !== task))}
                />
              }
            />
          )}
        />
      </VStack>
    </Box>
  );
}
