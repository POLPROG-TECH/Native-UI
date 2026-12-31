import { USAGE_SOURCES as GENERATED } from 'virtual:nui-token-refs';
import { isRecord } from '../../../../shared/isRecord';
import { TOKEN_KIND, type TokenKind } from '../searchTypes';
import type { RawTokenRef } from './tokenReferences';
import type { RefFiles, UsageSources } from './tokenUsage';

function isTokenKind(value: unknown): value is TokenKind {
  return Object.values(TOKEN_KIND).some((kind) => kind === value);
}

function isRawRef(value: unknown): value is RawTokenRef {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    isTokenKind(value[0]) &&
    typeof value[1] === 'string'
  );
}

function isRefFiles(value: unknown): value is RefFiles {
  return (
    isRecord(value) &&
    Object.values(value).every((refs) => Array.isArray(refs) && refs.every(isRawRef))
  );
}

export function isUsageSources(value: unknown): value is UsageSources {
  return isRecord(value) && isRefFiles(value.components) && isRefFiles(value.stories);
}

/** The virtual module is untyped, so its shape is checked here. */
export function loadUsageSources(): UsageSources {
  if (!isUsageSources(GENERATED)) {
    throw new Error('virtual:nui-token-refs has an unexpected shape');
  }

  return GENERATED;
}
