import { useReducer, useRef, useState } from 'react';
import { View, Text, ScrollView, Image, FlatList } from 'react-native';
import type {
  AnimationCallback,
  SharedValue as ReanimatedSharedValue,
  WithSpringConfig,
  WithTimingConfig,
} from 'react-native-reanimated';

type SharedValue<T> = Pick<ReanimatedSharedValue<T>, 'value' | 'get' | 'set'>;

function isUpdater<T>(next: T | ((value: T) => T)): next is (value: T) => T {
  return typeof next === 'function';
}

function createSharedValue<T>(
  initialValue: T,
  onChange: () => void = () => undefined,
): SharedValue<T> {
  let current = initialValue;

  const get = () => current;
  const set: SharedValue<T>['set'] = (next) => {
    const value = isUpdater(next) ? next(current) : next;

    if (Object.is(value, current)) {
      return;
    }

    current = value;
    onChange();
  };

  return {
    get,
    set,
    get value() {
      return get();
    },
    set value(next: T) {
      set(next);
    },
  };
}

/**
 * Animations jump to their end value, so the preview shows end states without
 * simulating timing.
 */
export function useSharedValue<T>(initialValue: T): SharedValue<T> {
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [sharedValue] = useState(() => createSharedValue(initialValue, rerender));

  return sharedValue;
}

export function useAnimatedStyle<T>(updater: () => T): T {
  return updater();
}

export function withTiming<T>(
  toValue: T,
  _config?: WithTimingConfig,
  callback?: AnimationCallback,
): T {
  if (callback) {
    callback(true);
  }

  return toValue;
}

export function withSpring<T>(
  toValue: T,
  _config?: WithSpringConfig,
  callback?: AnimationCallback,
): T {
  if (callback) {
    callback(true);
  }

  return toValue;
}

export function withDelay<T>(_delay: number, animation: T): T {
  return animation;
}

export function withSequence<T>(first: T, ...rest: T[]): T {
  return rest[rest.length - 1] ?? first;
}

export function withRepeat<T>(animation: T, _count?: number, _reverse?: boolean): T {
  return animation;
}

function rangeEnds(range: number[]): [number, number] | null {
  const first = range[0];
  const last = range[range.length - 1];

  return range.length < 2 || first === undefined || last === undefined ? null : [first, last];
}

export function interpolate(value: number, inputRange: number[], outputRange: number[]) {
  const input = rangeEnds(inputRange);
  const output = rangeEnds(outputRange);

  if (input === null || output === null) {
    return outputRange[0] ?? 0;
  }

  const ratio = (value - input[0]) / (input[1] - input[0]);
  const clamped = Math.max(0, Math.min(1, ratio));

  return output[0] + clamped * (output[1] - output[0]);
}

export const Extrapolation = {
  CLAMP: 'clamp',
  EXTEND: 'extend',
  IDENTITY: 'identity',
} as const;

export const Easing = {
  linear: (t: number) => t,
  ease: (t: number) => t,
  quad: (t: number) => t * t,
  cubic: (t: number) => t * t * t,
  bezier: () => (t: number) => t,
  bezierFn: () => (t: number) => t,
  in: (fn: (t: number) => number) => fn,
  out: (fn: (t: number) => number) => fn,
  inOut: (fn: (t: number) => number) => fn,
};

const Animated = {
  View,
  Text,
  ScrollView,
  Image,
  FlatList,
  createAnimatedComponent: <C>(component: C): C => component,
};

export default Animated;

interface AnimationBuilder {
  duration: () => AnimationBuilder;
  delay: () => AnimationBuilder;
  springify: () => AnimationBuilder;
}

const instantAnimation: AnimationBuilder = {
  duration: () => instantAnimation,
  delay: () => instantAnimation,
  springify: () => instantAnimation,
};

export const FadeIn = instantAnimation;
export const FadeInDown = instantAnimation;
export const FadeInUp = instantAnimation;
export const FadeOut = instantAnimation;
export const FadeOutDown = instantAnimation;
export const FadeOutUp = instantAnimation;
export const SlideInDown = instantAnimation;
export const SlideOutDown = instantAnimation;
export const Layout = instantAnimation;

export function runOnJS<F extends (...args: never[]) => unknown>(fn: F): F {
  return fn;
}

export function runOnUI<F extends (...args: never[]) => unknown>(fn: F): F {
  return fn;
}

export const cancelAnimation = () => undefined;

export function makeMutable<T>(value: T): SharedValue<T> {
  return createSharedValue(value);
}

export const useAnimatedRef = () => useRef(null);
export const useAnimatedScrollHandler = () => ({});
export const useAnimatedGestureHandler = () => ({});

export function useDerivedValue<T>(fn: () => T): SharedValue<T> {
  return createSharedValue(fn());
}
