import { configureGestures, getGestureEngine } from '../../src/gestures/engine';
import { responderEngine } from '../../src/gestures/responderEngine';
import type { GestureEngine } from '../../src/gestures/types';

describe('configureGestures', () => {
  describe('GIVEN an app that chose another engine', () => {
    describe('WHEN it calls the function without one', () => {
      it('THEN the built-in gestures are back', () => {
        const other: GestureEngine = { ...responderEngine };

        configureGestures(other);
        expect(getGestureEngine()).toBe(other);

        configureGestures();
        expect(getGestureEngine()).toBe(responderEngine);
      });
    });
  });
});
