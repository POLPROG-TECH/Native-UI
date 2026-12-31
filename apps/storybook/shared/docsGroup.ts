export const DOCS_GROUP = { components: 'Components', primitives: 'Primitives' } as const;

export type DocsGroup = (typeof DOCS_GROUP)[keyof typeof DOCS_GROUP];
