const MAX_LINE_LENGTH = 100;

const EXPORTED_COMPONENT = /^export function (\w+)/m;
const PROP_NAME = /^[A-Za-z_$][\w$]*$/;

/** Text that means the same inside JSX quotes; quotes, entities and line breaks do not. */
const PLAIN_JSX_TEXT = /^[^"&\\\n]*$/;

export type ExampleArgs = Readonly<Record<string, unknown>>;

function isPlainObject(value: object): boolean {
  const prototype: unknown = Object.getPrototypeOf(value);

  return (prototype === Object.prototype || prototype === null) && !('$$typeof' in value);
}

function isSerializable(value: unknown): boolean {
  if (typeof value === 'function' || typeof value === 'symbol') {
    return false;
  }

  if (typeof value !== 'object' || value === null) {
    return true;
  }

  const parts: unknown[] = Object.values(value);

  return (Array.isArray(value) || isPlainObject(value)) && parts.every(isSerializable);
}

function propSource(name: string, value: unknown): string {
  if (value === true) {
    return name;
  }

  if (typeof value === 'string' && PLAIN_JSX_TEXT.test(value)) {
    return `${name}="${value}"`;
  }

  return `${name}={${JSON.stringify(value)}}`;
}

function changedProps(initialArgs: ExampleArgs, args: ExampleArgs): string[] {
  const names = [...new Set([...Object.keys(initialArgs), ...Object.keys(args)])];

  return names
    .filter((name) => PROP_NAME.test(name) && isSerializable(args[name]))
    .filter((name) => JSON.stringify(args[name]) !== JSON.stringify(initialArgs[name]))
    .map((name) => propSource(name, args[name]));
}

function elementSource(component: string, props: ReadonlyArray<string>): string {
  const oneLine = `  return <${component} ${props.join(' ')} />;`;

  if (oneLine.length <= MAX_LINE_LENGTH) {
    return oneLine;
  }

  return [
    '  return (',
    `    <${component}`,
    ...props.map((prop) => `      ${prop}`),
    '    />',
    '  );',
  ].join('\n');
}

/**
 * Once a control is changed, a default export with the changed props is added,
 * so the copied file shows the same variant.
 */
export function sourceWithArgs(code: string, initialArgs: ExampleArgs, args: ExampleArgs): string {
  const component = EXPORTED_COMPONENT.exec(code)?.[1];
  const props = changedProps(initialArgs, args);

  if (component === undefined || props.length === 0) {
    return code;
  }

  return [
    code.trimEnd(),
    '',
    'export default function Example() {',
    elementSource(component, props),
    '}',
    '',
  ].join('\n');
}
