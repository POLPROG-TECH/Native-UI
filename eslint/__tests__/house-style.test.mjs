import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Linter } from 'eslint';
import { houseRules } from '../house-style.mjs';

function restrictedSyntax(code) {
  const rules = { 'no-restricted-syntax': houseRules['no-restricted-syntax'] };

  return new Linter().verify(code, [{ rules }]).map(({ message }) => message);
}

describe('GIVEN an animated style in the library', () => {
  describe('WHEN the list of its inputs is missing', () => {
    it('THEN it is reported, because the style would stand still in a browser', () => {
      const [message, ...others] = restrictedSyntax('useAnimatedStyle(() => ({}));');

      assert.match(message, /^List the inputs/);
      assert.deepEqual(others, []);
    });
  });

  describe('WHEN the inputs are listed', () => {
    it('THEN nothing is reported', () => {
      assert.deepEqual(restrictedSyntax('useAnimatedStyle(() => ({}), [offset]);'), []);
    });
  });

  describe('WHEN it calls a plain function', () => {
    it('THEN it is reported, because the app would crash on a phone', () => {
      const [message] = restrictedSyntax('useAnimatedStyle(() => ({ x: isRightToLeft() }), [x]);');

      assert.match(message, /^Call it before the style/);
    });
  });

  describe('WHEN it only reads shared values and calls worklets', () => {
    it('THEN nothing is reported', () => {
      const code =
        'useAnimatedStyle(() => ({ c: interpolateColor(p.get(), [0, 1], c), w: Math.max(0, w.get()) }), [p]);';

      assert.deepEqual(restrictedSyntax(code), []);
    });
  });
});
