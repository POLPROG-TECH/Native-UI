import type { FieldErrors, FieldName, FormErrors, FormValidator } from '../types';

interface SchemaIssue {
  readonly message: string;
  readonly path?: ReadonlyArray<PropertyKey | { readonly key: PropertyKey }> | undefined;
}

interface SchemaResult {
  readonly issues?: ReadonlyArray<SchemaIssue> | undefined;
}

/**
 * The part of the Standard Schema interface (https://standardschema.dev) that
 * validation needs. Zod, Valibot and ArkType schemas have it, so none of them
 * is a dependency of this package.
 */
export interface StandardSchema {
  readonly '~standard': {
    readonly version: 1;
    readonly vendor: string;
    readonly validate: (value: unknown) => SchemaResult | Promise<SchemaResult>;
  };
}

function isFieldName<V extends object>(key: unknown): key is FieldName<V> {
  return typeof key === 'string';
}

function issueKey({ path }: SchemaIssue): PropertyKey | undefined {
  const step = path?.[0];

  return typeof step === 'object' ? step.key : step;
}

function toFormErrors<V extends object>(
  values: V,
  issues: ReadonlyArray<SchemaIssue>,
): FormErrors<V> {
  const fieldErrors: FieldErrors<V> = {};
  let formError: string | undefined;

  issues.forEach((issue) => {
    const key = issueKey(issue);

    if (isFieldName<V>(key)) {
      fieldErrors[key] ??= issue.message;
    }

    /* A field without a value may not be on the screen, so its message is shown on the form too. */
    if (key === undefined || !(key in values)) {
      formError ??= issue.message;
    }
  });

  return { fieldErrors, formError };
}

/**
 * Uses a schema as the `validate` option of `useForm`. The first issue of each
 * field is shown; an issue about no single field becomes the form error, and one
 * about a field missing from the values is set on both. The form keeps the values as typed, so parse them in `onSubmit` when the schema
 * transforms them.
 *
 * @example
 * ```ts
 * const schema = z.object({ email: z.email('Enter an email address') });
 *
 * useForm({ initialValues: { email: '' }, validate: schemaValidator(schema), onSubmit });
 * ```
 */
export function schemaValidator<V extends object>(schema: StandardSchema): FormValidator<V> {
  return (values) => {
    const result = schema['~standard'].validate(values);

    if (result instanceof Promise) {
      throw new TypeError(
        '[native-ui] schemaValidator needs a synchronous schema. Move async checks to asyncValidators.',
      );
    }

    return result.issues ? toFormErrors(values, result.issues) : undefined;
  };
}
