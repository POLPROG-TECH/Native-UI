import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
export const STATIC_STORYBOOK = resolve(REPO_ROOT, 'apps/storybook/storybook-static');
export const LIBRARY_ROOT = resolve(REPO_ROOT, 'packages/native-ui');
export const LIBRARY_EXAMPLES = resolve(LIBRARY_ROOT, 'stories/examples');
export const CONSUMER_TEMPLATE = resolve(REPO_ROOT, 'apps/storybook/e2e/consumer');
