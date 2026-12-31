import { extractExamples } from '../../../../packages/native-ui/scripts/shared/docExamples.mjs';
import {
  isImportOnly,
  readDescriptions,
  readExample,
  readImports,
  readPublicApiImports,
  readStories,
} from './storyExamples.mjs';

export const LIBRARY = '@polprog/native-ui';
export const FORMS = `${LIBRARY}/forms`;

const EXAMPLE_MODULES = new Set(['react', 'react-native', LIBRARY, FORMS]);

/** Guide pages also show the screen around the components, which needs the safe area. */
const GUIDE_MODULES = new Set([...EXAMPLE_MODULES, 'react-native-safe-area-context']);

export function findStoryProblems(text, examples) {
  return readStories(text).flatMap((story) => {
    if (!story.copied) {
      return [`${story.exportName}: \`docs.source.code\` is not an example module (\`?raw\`)`];
    }

    const example = examples.get(story.copied);

    if (example === undefined) {
      return [`${story.exportName}: ${story.copied} does not exist`];
    }

    const { exports, shownProps } = readExample(example);
    const isShown = story.rendered.some(
      ({ component, module }) => module === story.copied && exports.includes(component),
    );
    const hidden = [...story.args]
      .map(([name, value]) => `${name}=${value}`)
      .filter((prop) => !shownProps.has(prop));

    return [
      ...(isShown ? [] : [`${story.exportName}: renders something else than ${story.copied}`]),
      ...hidden.map((prop) => `${story.exportName}: the copied file does not show ${prop}`),
    ];
  });
}

function findPrivateNames(imports, publicNames) {
  return imports
    .filter(({ name, module }) => publicNames.get(module)?.has(name) === false)
    .map(({ name, module }) => `${name} is not exported by ${module}`);
}

/** `zod/v4` → `zod`, `@scope/name/sub` → `@scope/name`. */
function packageOf(module) {
  return module
    .split('/')
    .slice(0, module.startsWith('@') ? 2 : 1)
    .join('/');
}

export function findExampleProblems(text, { isGuide, installed, publicNames }) {
  const { exports, modules, silentCallbacks } = readExample(text);
  const allowed = isGuide ? GUIDE_MODULES : EXAMPLE_MODULES;

  return [
    ...(exports.length === 1 ? [] : [`exports ${exports.length} names instead of one component`]),
    ...modules
      .filter((module) => !allowed.has(module) && !installed.has(packageOf(module)))
      .map(
        (module) =>
          `imports ${module}, which a reader does not have: name \`npm install ${packageOf(module)}\` in the story description`,
      ),
    ...findPrivateNames(readImports(text), publicNames),
    ...silentCallbacks.map((line) => `line ${line}: the callback does nothing`),
  ];
}

/** Import lines only: whole examples are modules, where the type check reaches them. */
export function findDescriptionProblems(text, publicNames) {
  const blocks = readDescriptions(text).flatMap((description) => extractExamples(description));
  const names = [
    ...blocks.flatMap(({ code }) => readImports(code)),
    ...readPublicApiImports(text).map((name) => ({
      name: name.replace(/^type /, ''),
      module: LIBRARY,
    })),
  ];

  return [
    ...blocks
      .filter(({ code }) => !isImportOnly(code))
      .map(({ code }) => `a description contains code outside an example: ${code.split('\n')[0]}`),
    ...findPrivateNames(names, publicNames),
  ];
}
