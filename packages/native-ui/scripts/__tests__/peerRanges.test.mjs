import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { minimumPeerSpecs, minimumVersion } from '../shared/peerRanges.mjs';

const PACKAGE_JSON = join(import.meta.dirname, '../../package.json');
const VERSION = /@[\d.]+$/;

describe('minimumVersion', () => {
  describe('GIVEN a plain lower bound', () => {
    describe('WHEN the minimum is read', () => {
      it('THEN the version after the operator is returned', () => {
        assert.equal(minimumVersion('>=0.84.0'), '0.84.0');
        assert.equal(minimumVersion(' >= 19.2.3 '), '19.2.3');
      });
    });
  });

  describe('GIVEN a range with no single lower bound', () => {
    describe('WHEN the minimum is read', () => {
      it('THEN it throws instead of guessing a version', () => {
        assert.throws(() => minimumVersion('^19.0.0 || ^20.0.0'), /not a plain ">=x.y.z"/);
        assert.throws(() => minimumVersion('*'), /not a plain ">=x.y.z"/);
      });
    });
  });
});

describe('minimumPeerSpecs', () => {
  describe('GIVEN the peers of the package, some of them optional', () => {
    describe('WHEN the install specs are built', () => {
      it('THEN every peer is listed at its minimum version', () => {
        const { peerDependencies } = JSON.parse(readFileSync(PACKAGE_JSON, 'utf8'));
        const names = minimumPeerSpecs(peerDependencies).map((spec) => spec.replace(VERSION, ''));

        assert.deepEqual(names, Object.keys(peerDependencies));
      });
    });
  });

  describe('GIVEN one peer', () => {
    describe('WHEN the install specs are built', () => {
      it('THEN its name and minimum version are joined the way npm reads them', () => {
        assert.deepEqual(minimumPeerSpecs({ react: '>=19.2.3' }), ['react@19.2.3']);
      });
    });
  });
});
