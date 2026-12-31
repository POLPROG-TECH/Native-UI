import { readFileSync } from 'node:fs';
import ts from 'typescript';

/** For modules that import nothing, so `node --test` can cover them without a bundler. */
export function importTypeScript(url) {
  const { outputText } = ts.transpileModule(readFileSync(url, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });

  return import(`data:text/javascript,${encodeURIComponent(outputText)}`);
}
