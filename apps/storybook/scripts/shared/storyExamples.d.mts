export interface StoryExample {
  exportName: string;
  copied: string | undefined;
}

export function readStories(text: string): StoryExample[];
