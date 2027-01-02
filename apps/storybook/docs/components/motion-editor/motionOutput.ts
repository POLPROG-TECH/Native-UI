import { MOTION_PRESETS, type MotionConfig, type MotionPreset } from '@polprog/native-ui';
import { appThemeCode, entryCode } from '../editors/configCode';
import { MOTION_KINDS, type MotionSettings } from './motionSettings';

/** One number when every kind has the same bounce, otherwise only the kinds that differ. */
function changedBounce({ preset, bounce }: MotionSettings): MotionConfig['bounce'] {
  const start = MOTION_PRESETS[preset].bounce;
  const changed = MOTION_KINDS.filter((kind) => bounce[kind] !== start[kind]);

  if (changed.length === 0) {
    return undefined;
  }

  const isTheSame = MOTION_KINDS.every((kind) => bounce[kind] === bounce.touch);

  return isTheSame ? bounce.touch : Object.fromEntries(changed.map((kind) => [kind, bounce[kind]]));
}

/** The shortest setting that gives the motion on screen. */
export function motionConfigOf(settings: MotionSettings): MotionPreset | MotionConfig {
  const { preset, speed } = settings;
  const bounce = changedBounce(settings);
  const isOwnSpeed = speed !== MOTION_PRESETS[preset].speed;

  if (!isOwnSpeed && bounce === undefined) {
    return preset;
  }

  return {
    preset,
    ...(isOwnSpeed ? { speed } : {}),
    ...(bounce === undefined ? {} : { bounce }),
  };
}

export function motionCodeOf(settings: MotionSettings): string {
  return appThemeCode(
    ['NativeUIProvider', 'type NativeUIConfig'],
    [entryCode({ opening: 'motion: ', value: motionConfigOf(settings), closing: ',' })],
  );
}
