/**
 * The API report cannot see values: modules that import each other in a circle
 * leave some of them undefined.
 */
import * as NativeUI from '../src/index';

describe('package entry point', () => {
  describe('GIVEN an app that imports the package', () => {
    describe('WHEN all of its modules are loaded', () => {
      it.each(Object.entries(NativeUI))('THEN %s has a value', (_name, value) => {
        expect(value).toBeDefined();
      });
    });
  });
});
