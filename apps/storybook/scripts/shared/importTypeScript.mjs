import { readFileSync } from 'node:fs';
import ts from 'typescript';

const PACKAGE_IMPORT = /(?<=from ')[^.'][^']*(?=')/g;

/**
 * For modules that import nothing of ours, so `node --test` can cover them without a
 * bundler. A `data:` module cannot find packages by name, so they get their full address.
 */
export function importTypeScript(url) {
  const { outputText } = ts.transpileModule(readFileSync(url, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const source = outputText.replace(PACKAGE_IMPORT, (name) => import.meta.resolve(name));

  return import(`data:text/javascript,${encodeURIComponent(source)}`);
}
