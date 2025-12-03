import {
  loadSettings,
  saveSettings,
  DEFAULT_SETTINGS,
  getDailyPomodoros,
  incrementDailyPomodoros,
  resetDailyGoals,
  shouldResetDailyGoals,
} from '@/utils/storage';

describe('Storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('loadSettings returns default settings when nothing is stored', () => {
    const settings = loadSettings();
    expect(settings).toEqual(DEFAULT_SETTINGS);
  });

  test('saveSettings and loadSettings work correctly', () => {
    const customSettings = {
      ...DEFAULT_SETTINGS,
      workDuration: 30,
      tickEnabled: false,
    };
    saveSettings(customSettings);
    const loaded = loadSettings();
    expect(loaded.workDuration).toBe(30);
    expect(loaded.tickEnabled).toBe(false);
  });

  test('getDailyPomodoros returns 0 initially', () => {
    expect(getDailyPomodoros()).toBe(0);
  });

  test('incrementDailyPomodoros works', () => {
    expect(incrementDailyPomodoros()).toBe(1);
    expect(incrementDailyPomodoros()).toBe(2);
    expect(getDailyPomodoros()).toBe(2);
  });

  test('resetDailyGoals resets daily pomodoros', () => {
    incrementDailyPomodoros();
    incrementDailyPomodoros();
    resetDailyGoals();
    expect(getDailyPomodoros()).toBe(0);
  });

  test('DEFAULT_SETTINGS has tickEnabled false', () => {
    expect(DEFAULT_SETTINGS.tickEnabled).toBe(false);
  });
});


