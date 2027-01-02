const LOWER_BOUND = /^>=\s*(\d+\.\d+\.\d+)$/;

export function minimumVersion(range) {
  const match = LOWER_BOUND.exec(range.trim());

  if (!match) {
    throw new Error(`Peer range "${range}" is not a plain ">=x.y.z" lower bound.`);
  }

  return match[1];
}

/** Optional peers too: an app may leave them out, but not find the minimum untrue. */
export function minimumPeerSpecs(peerDependencies) {
  return Object.entries(peerDependencies).map(
    ([name, range]) => `${name}@${minimumVersion(range)}`,
  );
}
