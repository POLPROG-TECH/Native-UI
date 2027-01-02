/** @type {import('jest').Config} */
const path = require('path');
const reactPath = path.dirname(require.resolve('react/package.json'));
const reactDomPath = path.dirname(require.resolve('react-dom/package.json'));

/* A second copy of React fails with "Invalid hook call". */
const hoistedReactMapper = {
  '^react$': reactPath,
  '^react/(.*)$': path.join(reactPath, '$1'),
};

const NATIVE_TESTS_DIR = '<rootDir>/__tests__/native/';
/** Needs the real Gesture Handler, which only runs on the real React Native. */
const GESTURE_MODULE = '/src/modules/gestureHandler/';

const domProject = {
  displayName: 'dom',
  rootDir: __dirname,
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.json',
        jsx: 'react-jsx',
      },
    ],
  },
  testMatch: ['**/__tests__/**/*.test.(ts|tsx)'],
  testPathIgnorePatterns: ['/node_modules/', NATIVE_TESTS_DIR],
  setupFilesAfterEnv: ['./jest.setup.js'],
  coveragePathIgnorePatterns: ['/node_modules/', GESTURE_MODULE],
  roots: ['<rootDir>'],
  moduleNameMapper: {
    ...hoistedReactMapper,
    '^react-dom$': reactDomPath,
    '^react-dom/(.*)$': path.join(reactDomPath, '$1'),
    '^react-native$': '<rootDir>/__mocks__/react-native.js',
    '^react-native/(.*)$': '<rootDir>/__mocks__/react-native.js',
    '^react-native-reanimated$': '<rootDir>/__mocks__/react-native-reanimated.js',
    '^react-native-safe-area-context$': '<rootDir>/__mocks__/react-native-safe-area-context.js',
  },
};

/**
 * Runs `__tests__/native` on the real React Native preset, for behavior the
 * jsdom mock cannot prove.
 */
const nativeProject = {
  displayName: 'native',
  rootDir: __dirname,
  preset: '@react-native/jest-preset',
  /**
   * `__mocks__` must stay outside of `roots`: Jest applies it to node modules
   * on its own, which would replace the real `react-native`.
   */
  roots: [NATIVE_TESTS_DIR, '<rootDir>/src/'],
  testMatch: [`${NATIVE_TESTS_DIR}**/*.test.ts?(x)`],
  transform: {
    /** The same key as in the preset, so this entry replaces it. */
    '^.+\\.(js|ts|tsx)$': [
      'babel-jest',
      { presets: ['module:@react-native/babel-preset'], babelrc: false, configFile: false },
    ],
  },
  /**
   * The preset only transforms React Native itself, but these packages publish
   * untranspiled sources as well.
   */
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-native-gesture-handler|react-native-reanimated|react-native-safe-area-context|react-native-worklets)/)',
  ],
  resolver: '<rootDir>/jest.native-resolver.js',
  setupFiles: ['react-native-gesture-handler/jestSetup'],
  /**
   * Every file is covered by one project only: Babel and ts-jest instrument it
   * differently, and Istanbul would add both sets up.
   */
  coveragePathIgnorePatterns: ['/node_modules/', '/src/(?!modules/gestureHandler/)'],
  moduleNameMapper: {
    ...hoistedReactMapper,
    '^react-native-reanimated$': require.resolve('react-native-reanimated/mock'),
    '^react-native-safe-area-context$': '<rootDir>/__tests__/native/mocks/safe-area-context.js',
  },
};

module.exports = {
  projects: [domProject, nativeProject],
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/**/index.ts'],
  /** The defaults and `json-summary`, which the stats page of Storybook reads. */
  coverageReporters: ['clover', 'json', 'json-summary', 'lcov', 'text'],
  /**
   * About two points under the measured coverage, so a real regression fails
   * the run while small refactors do not.
   */
  coverageThreshold: {
    global: {
      branches: 92,
      functions: 96,
      lines: 97,
      statements: 97,
    },
  },
};
