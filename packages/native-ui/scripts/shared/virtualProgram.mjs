import ts from 'typescript';

export function createVirtualProgram({ virtual, options, files = [] }) {
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;

  host.fileExists = (path) => virtual.has(path) || fileExists(path);
  host.readFile = (path) => virtual.get(path) ?? readFile(path);
  host.getSourceFile = (path, version, ...rest) =>
    virtual.has(path)
      ? ts.createSourceFile(path, virtual.get(path), version, true)
      : getSourceFile(path, version, ...rest);
  host.writeFile = () => undefined;

  return ts.createProgram([...virtual.keys(), ...files], options, host);
}
