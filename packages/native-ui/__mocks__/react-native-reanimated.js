const React = require('react');

const createAnimatedComponent = (component) => component;

const makePassthrough = (componentName) =>
  React.forwardRef(function AnimatedPassthrough(
    { entering: _entering, exiting: _exiting, layout: _layout, ...rest },
    ref,
  ) {
    const RN = require('react-native');

    return React.createElement(RN[componentName], { ...rest, ref });
  });

const AnimatedView = makePassthrough('View');
const AnimatedText = makePassthrough('Text');

const makeAnimationBuilder = () => {
  const builder = {};
  builder.duration = jest.fn(() => builder);
  builder.delay = jest.fn(() => builder);
  builder.springify = jest.fn(() => builder);
  builder.damping = jest.fn(() => builder);
  builder.build = jest.fn(() => builder);

  return builder;
};

const createSharedValue = (initial) => {
  const shared = {
    value: initial,
    get: () => shared.value,
    set: (next) => {
      shared.value = typeof next === 'function' ? next(shared.value) : next;
    },
  };

  return shared;
};

module.exports = {
  /* Like the real hook, the value keeps its identity across renders. */
  useSharedValue: jest.fn((init) => React.useState(() => createSharedValue(init))[0]),
  useAnimatedStyle: jest.fn(() => ({})),
  withTiming: jest.fn((val) => val),
  withSpring: jest.fn((val) => val),
  withRepeat: jest.fn((val) => val),
  withSequence: jest.fn((val) => val),
  withDelay: jest.fn((_, val) => val),
  runOnJS: jest.fn((fn) => fn),
  Easing: {
    bezier: jest.fn(),
    ease: jest.fn(),
    linear: jest.fn(),
    inOut: jest.fn((fn) => fn),
    in: jest.fn((fn) => fn),
    out: jest.fn((fn) => fn),
  },
  FadeIn: makeAnimationBuilder(),
  FadeOut: makeAnimationBuilder(),
  FadeInDown: makeAnimationBuilder(),
  FadeOutDown: makeAnimationBuilder(),
  FadeInUp: makeAnimationBuilder(),
  FadeOutUp: makeAnimationBuilder(),
  SlideInDown: makeAnimationBuilder(),
  SlideOutDown: makeAnimationBuilder(),
  SlideInUp: makeAnimationBuilder(),
  SlideOutUp: makeAnimationBuilder(),
  View: AnimatedView,
  Text: AnimatedText,
  default: {
    createAnimatedComponent,
    View: AnimatedView,
    Text: AnimatedText,
  },
  createAnimatedComponent,
};
