import { useContext, useEffect, useState, type ComponentProps } from 'react';
import { Canvas, DocsContext, useOf } from '@storybook/addon-docs/blocks';
import { STORY_ARGS_UPDATED } from 'storybook/internal/core-events';
import { isRecord } from '../../shared/isRecord';
import { sourceWithArgs, type ExampleArgs } from './exampleSource';

type CanvasProps = ComponentProps<typeof Canvas>;
type Story = ReturnType<typeof useOf<'story'>>['story'];

interface ArgsUpdate {
  storyId: string;
  args: ExampleArgs;
}

const EXAMPLE_LANGUAGE = 'tsx';

function argsOf(value: unknown): ExampleArgs {
  return isRecord(value) ? value : {};
}

function exampleOf(docs: unknown): string | null {
  const source = isRecord(docs) ? docs.source : null;
  const code = isRecord(source) ? source.code : null;

  return typeof code === 'string' ? code : null;
}

function useLiveArgs(story: Story): { initialArgs: ExampleArgs; args: ExampleArgs } {
  const { channel, getStoryContext } = useContext(DocsContext);
  const context = getStoryContext(story);
  const [args, setArgs] = useState(() => argsOf(context.args));

  useEffect(() => {
    const onUpdate = (update: ArgsUpdate) => {
      if (update.storyId === story.id) {
        setArgs(update.args);
      }
    };

    channel.on(STORY_ARGS_UPDATED, onUpdate);

    return () => channel.off(STORY_ARGS_UPDATED, onUpdate);
  }, [channel, story.id]);

  return { initialArgs: argsOf(context.initialArgs), args };
}

export function ExampleCanvas(props: CanvasProps) {
  const { story } = useOf(props.of ?? 'story', ['story']);
  const { initialArgs, args } = useLiveArgs(story);
  const example = exampleOf(story.parameters.docs);

  if (example === null) {
    return <Canvas {...props} />;
  }

  const code = sourceWithArgs(example, initialArgs, args);

  return <Canvas {...props} source={{ ...props.source, code, language: EXAMPLE_LANGUAGE }} />;
}
