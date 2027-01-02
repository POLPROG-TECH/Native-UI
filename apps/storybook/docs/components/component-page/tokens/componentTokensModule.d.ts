/*
 * An ambient module declaration cannot import relative types, so this is
 * `unknown` and checked in componentTokens.ts.
 */
declare module 'virtual:nui-component-tokens' {
  export const COMPONENT_TOKENS: unknown;
}
