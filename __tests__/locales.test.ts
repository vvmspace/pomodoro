import { getTranslations, translations } from '@/utils/locales';

describe('Locales', () => {
  test('getTranslations returns Spanish by default', () => {
    const t = getTranslations('es');
    expect(t.work).toBe('Trabajo');
    expect(t.start).toBe('Iniciar');
  });

  test('getTranslations returns English when requested', () => {
    const t = getTranslations('en');
    expect(t.work).toBe('Work');
    expect(t.start).toBe('Start');
  });

  test('all translations have required keys', () => {
    const requiredKeys = [
      'work', 'shortBreak', 'longBreak', 'start', 'pause', 'reset', 'skip',
      'settings', 'about', 'sound', 'tick', 'notifications', 'workDuration',
      'shortBreakDuration', 'longBreakDuration', 'pomodorosPerRound',
      'pomodorosPerDay', 'language', 'minutes', 'pomodoros', 'of', 'today',
      'round', 'close', 'workComplete', 'breakComplete', 'roundComplete'
    ];

    Object.values(translations).forEach(locale => {
      requiredKeys.forEach(key => {
        expect(locale).toHaveProperty(key);
        expect(locale[key as keyof typeof locale]).toBeTruthy();
      });
    });
  });
});


