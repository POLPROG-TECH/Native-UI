/*
 * An ambient module declaration cannot import relative types, so this is
 * `unknown` and checked in tokenUsageSources.ts.
 */
declare module 'virtual:nui-token-refs' {
  export const USAGE_SOURCES: unknown;
}
