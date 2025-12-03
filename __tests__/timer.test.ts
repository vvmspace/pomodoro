import { Timer } from '@/utils/timer';

describe('Timer class', () => {
  let timer: Timer;

  beforeEach(() => {
    timer = new Timer({
      workDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 20,
      pomodorosPerRound: 4,
    });
  });

  afterEach(() => {
    timer.destroy();
  });

  test('initial state is correct', () => {
    const state = timer.getState();
    expect(state.phase).toBe('work');
    expect(state.timeLeft).toBe(25 * 60);
    expect(state.isRunning).toBe(false);
    expect(state.currentPomodoro).toBe(1);
  });

  test('start and pause work', () => {
    timer.start();
    expect(timer.getState().isRunning).toBe(true);
    timer.pause();
    expect(timer.getState().isRunning).toBe(false);
  });

  test('reset works', () => {
    timer.start();
    timer.reset();
    const state = timer.getState();
    expect(state.isRunning).toBe(false);
    expect(state.phase).toBe('work');
    expect(state.currentPomodoro).toBe(1);
    expect(state.pomodorosCompleted).toBe(0);
  });

  test('skip works', () => {
    timer.start();
    timer.skip();
    const state = timer.getState();
    expect(state.phase).toBe('shortBreak');
    expect(state.isRunning).toBe(false);
  });

  test('tick decreases timeLeft', (done) => {
    timer.start();
    const initialTime = timer.getState().timeLeft;
    setTimeout(() => {
      const newTime = timer.getState().timeLeft;
      expect(newTime).toBeLessThan(initialTime);
      done();
    }, 1100);
  });

  test('getTimeLeftFromTimestamp returns correct time when running', () => {
    timer.start();
    const timeLeft = timer.getTimeLeftFromTimestamp();
    expect(timeLeft).toBeLessThanOrEqual(25 * 60);
    expect(timeLeft).toBeGreaterThan(25 * 60 - 2);
  });

  test('getTimeLeftFromTimestamp returns state timeLeft when paused', () => {
    timer.start();
    timer.pause();
    const timeLeft = timer.getTimeLeftFromTimestamp();
    const state = timer.getState();
    expect(timeLeft).toBe(state.timeLeft);
  });
});


