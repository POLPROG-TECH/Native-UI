import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CONSUMER_TEMPLATE, LIBRARY_ROOT } from './paths.mjs';

const LIBRARY = '@polprog/native-ui';

const DEPENDENCIES = [
  'react',
  'react-dom',
  'react-native',
  'react-native-web',
  'react-native-reanimated',
  'react-native-worklets',
  'react-native-safe-area-context',
  'react-hook-form',
  'zod',
  'typescript',
  'vite',
  '@types/react',
];

const NPM = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const requireFromLibrary = createRequire(join(LIBRARY_ROOT, 'package.json'));

/** `tsc` reports its errors on stdout. */
function run(command, args, cwd) {
  try {
    return execFileSync(command, args, { cwd, encoding: 'utf8', stdio: 'pipe' });
  } catch (error) {
    throw new Error(`${command} ${args.join(' ')} failed\n${error.stdout}\n${error.stderr}`, {
      cause: error,
    });
  }
}

function installedVersion(name) {
  const folder = requireFromLibrary.resolve
    .paths(name)
    .map((path) => join(path, name, 'package.json'))
    .find((path) => {
      try {
        return readFileSync(path, 'utf8') !== '';
      } catch {
        return false;
      }
    });

  if (!folder) {
    throw new Error(`${name} is not installed in this repository. Run npm ci first.`);
  }

  return JSON.parse(readFileSync(folder, 'utf8')).version;
}

function packLibrary(destination) {
  const output = run(
    NPM,
    ['pack', '--ignore-scripts', '--json', '--pack-destination', destination],
    LIBRARY_ROOT,
  );

  return JSON.parse(output)[0].filename;
}

/** Outside this repository, so that nothing resolves to the workspace. */
export function createConsumerProject() {
  const root = mkdtempSync(join(tmpdir(), 'native-ui-consumer-'));
  const copiedFolder = join(root, 'src/copied');
  const bin = (name) => join(root, 'node_modules/.bin', name);

  cpSync(CONSUMER_TEMPLATE, root, { recursive: true });
  mkdirSync(copiedFolder, { recursive: true });

  const manifest = {
    name: 'native-ui-consumer',
    private: true,
    type: 'module',
    dependencies: {
      [LIBRARY]: `file:${packLibrary(root)}`,
      ...Object.fromEntries(DEPENDENCIES.map((name) => [name, installedVersion(name)])),
    },
  };

  writeFileSync(join(root, 'package.json'), JSON.stringify(manifest, null, 2));
  run(NPM, ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--prefer-offline'], root);

  return {
    distFolder: join(root, 'dist'),
    writeExample: (name, code) => writeFileSync(join(copiedFolder, `${name}.tsx`), code),
    typeCheck: () => run(bin('tsc'), ['-p', 'tsconfig.json'], root),
    bundle: () => run(bin('vite'), ['build', '--logLevel', 'error'], root),
    remove: () => rmSync(root, { recursive: true, force: true }),
  };
}
