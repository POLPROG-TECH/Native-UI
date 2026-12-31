/*
 * Renders plain HTML with ARIA attributes. It proves logic and markup, not real
 * React Native semantics: those belong in the `native` project.
 */
const { StyleSheet } = require('./react-native/styles');
const views = require('./react-native/views');
const controls = require('./react-native/controls');
const containers = require('./react-native/containers');
const apis = require('./react-native/apis');

module.exports = {
  StyleSheet,
  ...views,
  ...controls,
  ...containers,
  ...apis,
};
