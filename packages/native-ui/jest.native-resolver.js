/*
 * Jest accepts a single resolver, but both the React Native preset and
 * Reanimated need their own.
 */
const resolveReactNative = require('@react-native/jest-preset/jest/resolver.js');
const resolveReanimated = require('react-native-reanimated/jest/resolver');

/** @type {import('jest-resolve').SyncResolver} */
module.exports = (request, options) =>
  resolveReanimated(request, {
    ...options,
    defaultResolver: (nextRequest, nextOptions) =>
      resolveReactNative(nextRequest, {
        ...nextOptions,
        defaultResolver: options.defaultResolver,
      }),
  });
