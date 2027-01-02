import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { importTypeScript } from '../shared/importTypeScript.mjs';

const ROOT = new URL('../../../../', import.meta.url);
const EXAMPLES = new URL('packages/native-ui/stories/examples/', ROOT);

const { CATALOG } = await importTypeScript(
  new URL('apps/storybook/shared/componentCatalog.ts', ROOT),
);
const { PHONE_APP, phoneLinkOf } = await importTypeScript(
  new URL('apps/storybook/docs/components/phone/phoneApp.ts', ROOT),
);
const { componentOfLink } = await importTypeScript(
  new URL('apps/example/src/examples/componentLink.ts', ROOT),
);
const { expo } = JSON.parse(readFileSync(new URL('apps/example/app.json', ROOT), 'utf8'));
const names = Object.values(CATALOG).flat();

describe('GIVEN the links from the docs to the example app', () => {
  describe('WHEN the app reads the link of a component', () => {
    it('THEN it finds the same component', () => {
      assert.deepEqual(
        names.map((name) => componentOfLink(phoneLinkOf(name))),
        names,
      );
    });

    it('THEN the phone knows which app the link belongs to', () => {
      assert.equal(PHONE_APP.address, `${expo.scheme}://`);
    });

    it('THEN the app has examples to show', () => {
      assert.deepEqual(
        names.filter((name) => !existsSync(new URL(`${name}/`, EXAMPLES))),
        [],
      );
    });
  });

  describe('WHEN something else opens the app', () => {
    it('THEN no component is asked for', () => {
      const others = [
        null,
        undefined,
        '',
        'nativeui://',
        'nativeui://component/',
        'nativeui://settings/Button',
      ];

      assert.deepEqual(
        others.map((url) => componentOfLink(url)),
        others.map(() => null),
      );
    });
  });
});
