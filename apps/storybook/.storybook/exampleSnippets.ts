import { existsSync, readFileSync } from 'node:fs';
import * as path from 'node:path';
import { storyNameFromExport, toId } from 'storybook/internal/csf';
import type { StoryDocsProvider } from 'storybook/internal/types';
import { readStories } from '../scripts/shared/storyExamples.mjs';

function examplesById(storyFile: string, componentId: string): Map<string, string> {
  const examples = readStories(readFileSync(storyFile, 'utf8')).flatMap(
    ({ exportName, copied }) => {
      const file = copied ? path.resolve(path.dirname(storyFile), copied) : null;

      return file && existsSync(file)
        ? [
            [
              toId(componentId, storyNameFromExport(exportName)),
              readFileSync(file, 'utf8'),
            ] as const,
          ]
        : [];
    },
  );

  return new Map(examples);
}

/** Storybook would print the render function, which names an example component no project has. */
export function provideExampleSnippets(next: StoryDocsProvider | undefined): StoryDocsProvider {
  return async (input) => {
    const payload = await next?.(input);

    if (!payload) {
      return payload;
    }

    const examples = examplesById(path.resolve(payload.path), payload.id);
    const stories = Object.values(payload.stories);

    if (!stories.every(({ id }) => examples.has(id))) {
      return payload;
    }

    return {
      ...payload,
      /* The files carry their own imports. */
      import: undefined,
      stories: Object.fromEntries(
        stories.map((story) => [story.id, { ...story, snippet: examples.get(story.id) }]),
      ),
    };
  };
}
