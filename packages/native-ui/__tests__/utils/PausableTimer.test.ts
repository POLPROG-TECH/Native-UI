import { PausableTimer } from '../../src/utils/PausableTimer';

const DELAY_MS = 1000;

describe('PausableTimer', () => {
  let timer: PausableTimer;
  let run: jest.Mock;

  beforeEach(() => {
    jest.useFakeTimers();
    timer = new PausableTimer();
    run = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a call that waits', () => {
    describe('WHEN it is paused for a long time and resumed', () => {
      it('THEN it runs after the time it had left', () => {
        timer.start(run, DELAY_MS);
        jest.advanceTimersByTime(700);
        timer.pause();
        jest.advanceTimersByTime(60_000);
        timer.resume();
        jest.advanceTimersByTime(299);

        expect(run).not.toHaveBeenCalled();
        jest.advanceTimersByTime(1);
        expect(run).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN it is paused twice and resumed twice', () => {
      it('THEN no time is lost and it runs once', () => {
        timer.start(run, DELAY_MS);
        jest.advanceTimersByTime(400);
        timer.pause();
        jest.advanceTimersByTime(400);
        timer.pause();
        timer.resume();
        timer.resume();
        jest.advanceTimersByTime(599);

        expect(run).not.toHaveBeenCalled();
        jest.advanceTimersByTime(DELAY_MS);
        expect(run).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN it is stopped', () => {
      it('THEN not even resuming brings it back', () => {
        timer.start(run, DELAY_MS);
        timer.stop();
        timer.resume();
        jest.advanceTimersByTime(DELAY_MS);

        expect(run).not.toHaveBeenCalled();
      });
    });

    describe('WHEN another one is started', () => {
      it('THEN only the newer one runs', () => {
        const newer = jest.fn();

        timer.start(run, DELAY_MS);
        timer.start(newer, DELAY_MS);
        jest.advanceTimersByTime(DELAY_MS);

        expect(run).not.toHaveBeenCalled();
        expect(newer).toHaveBeenCalledTimes(1);
      });
    });
  });
});
