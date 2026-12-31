/**
 * react-native-web's Animated reads the Node-style `global`, which the Vitest
 * browser run does not define.
 */
Object.assign(globalThis, { global: globalThis });
