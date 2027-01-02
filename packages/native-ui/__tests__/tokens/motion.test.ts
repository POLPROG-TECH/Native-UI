import {
  MOTION_KIND,
  MOTION_PRESET,
  MOTION_PRESETS,
  motionClock,
  resolveMotion,
  springOf,
  type MotionPreset,
  type SpringShape,
} from '../../src/tokens/motion';
import { withDev } from '../shared/withDev';

const DURATION_MS = 400;
const STEP_S = 0.0005;

/** Follows the spring from 0 to 1 and returns its place after each step. */
function follow({ mass, stiffness, damping }: SpringShape, durationMs: number): number[] {
  const places: number[] = [];
  let [place, speed] = [0, 0];

  for (let time = 0; time < durationMs / 1000; time += STEP_S) {
    speed += ((stiffness * (1 - place) - damping * speed) / mass) * STEP_S;
    place += speed * STEP_S;
    places.push(place);
  }

  return places;
}

describe('springOf', () => {
  describe('GIVEN a spring without a bounce', () => {
    describe('WHEN its time is over', () => {
      it('THEN it is there and has never gone too far', () => {
        const places = follow(springOf(DURATION_MS, 0), DURATION_MS);

        expect(places[places.length - 1]).toBeGreaterThan(0.98);
        expect(Math.max(...places)).toBeLessThanOrEqual(1);
      });
    });
  });

  describe('GIVEN springs that bounce', () => {
    describe('WHEN they swing past the end', () => {
      it('THEN the one with the larger bounce goes further', () => {
        const [small, large] = [0.2, 0.5].map((bounce) =>
          Math.max(...follow(springOf(DURATION_MS, bounce), DURATION_MS)),
        );

        expect(small).toBeGreaterThan(1);
        expect(large).toBeGreaterThan(small ?? 0);
      });
    });
  });

  describe('GIVEN a bounce of 1, with which a spring would swing forever', () => {
    describe('WHEN the spring is built', () => {
      it('THEN it still comes to rest', () => {
        expect(springOf(DURATION_MS, 1).damping).toBeGreaterThan(0);
      });
    });
  });
});

describe('resolveMotion', () => {
  describe('GIVEN no setting', () => {
    describe('WHEN the motion is resolved', () => {
      it('THEN it is the one of the theme', () => {
        expect(resolveMotion(undefined, MOTION_PRESETS.lively)).toBe(MOTION_PRESETS.lively);
      });
    });
  });

  describe('GIVEN the name of a preset', () => {
    describe('WHEN the motion is resolved', () => {
      it.each(Object.values(MOTION_PRESET))('THEN it is that preset (%s)', (preset) => {
        expect(resolveMotion(preset)).toEqual(MOTION_PRESETS[preset]);
      });
    });
  });

  describe('GIVEN a preset with settings of its own', () => {
    describe('WHEN one number stands for the bounce', () => {
      it('THEN every kind of move has it', () => {
        const { bounce } = resolveMotion({ preset: MOTION_PRESET.calm, bounce: 0.25 });

        expect(new Set(Object.values(bounce))).toEqual(new Set([0.25]));
      });
    });

    describe('WHEN only one kind of move is set', () => {
      it('THEN the others keep the bounce of the preset', () => {
        const { speed, bounce } = resolveMotion({
          preset: MOTION_PRESET.lively,
          speed: 2,
          bounce: { [MOTION_KIND.pop]: 0 },
        });

        expect(speed).toBe(2);
        expect(bounce).toEqual({ ...MOTION_PRESETS.lively.bounce, pop: 0 });
      });
    });
  });

  describe('GIVEN settings that cannot work', () => {
    describe('WHEN the motion is resolved', () => {
      it.each([
        { config: { speed: 0 }, warning: 'motion.speed has to be greater than 0' },
        { config: { speed: Number.NaN }, warning: 'motion.speed has to be greater than 0' },
        { config: 'wild' as MotionPreset, warning: 'Unknown motion preset "wild"' },
      ])('THEN the motion of the theme stays and the developer is told ($warning)', (given) => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        withDev(() => expect(resolveMotion(given.config)).toEqual(MOTION_PRESETS.balanced));

        expect(warn).toHaveBeenCalledWith(expect.stringContaining(given.warning));
        warn.mockRestore();
      });
    });
  });
});

describe('motionClock', () => {
  describe('GIVEN a motion that is twice as fast', () => {
    describe('WHEN a duration is read', () => {
      it('THEN it is half as long', () => {
        const time = motionClock({ ...MOTION_PRESETS.balanced, speed: 2 });

        expect(time(300)).toBe(150);
      });
    });
  });
});
