export interface TimerSettings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  pomodorosPerRound: number;
  pomodorosPerDay: number;
  soundEnabled: boolean;
  tickEnabled: boolean;
  notificationsEnabled: boolean;
  language: 'es' | 'en';
}

export const DEFAULT_SETTINGS: TimerSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 20,
  pomodorosPerRound: 4,
  pomodorosPerDay: 12,
  soundEnabled: true,
  tickEnabled: false,
  notificationsEnabled: true,
  language: 'es',
};

export const STORAGE_KEYS = {
  SETTINGS: 'pomidorko_settings',
  STATE: 'pomidorko_state',
  LAST_RESET_DATE: 'pomidorko_last_reset',
  DAILY_POMODOROS: 'pomidorko_daily',
};

export function loadSettings(): TimerSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (stored) {
      const parsed = JSON.parse(stored);
      const merged = { ...DEFAULT_SETTINGS, ...parsed };
      if (!parsed.hasOwnProperty('tickEnabled')) {
        merged.tickEnabled = false;
      }
      return merged;
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
  
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: TimerSettings): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function shouldResetDailyGoals(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const lastReset = localStorage.getItem(STORAGE_KEYS.LAST_RESET_DATE);
    if (!lastReset) return true;
    
    const lastResetDate = new Date(lastReset);
    const now = new Date();
    
    if (now.getHours() >= 6 && lastResetDate.getDate() !== now.getDate()) {
      return true;
    }
    
    if (now.getHours() < 6 && lastResetDate.getDate() === now.getDate() - 1) {
      return true;
    }
    
    return false;
  } catch (e) {
    return true;
  }
}

export function resetDailyGoals(): void {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem(STORAGE_KEYS.DAILY_POMODOROS, '0');
  localStorage.setItem(STORAGE_KEYS.LAST_RESET_DATE, new Date().toISOString());
}

export function getDailyPomodoros(): number {
  if (typeof window === 'undefined') return 0;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.DAILY_POMODOROS);
    return stored ? parseInt(stored, 10) : 0;
  } catch (e) {
    return 0;
  }
}

export function incrementDailyPomodoros(): number {
  if (typeof window === 'undefined') return 0;
  
  const current = getDailyPomodoros();
  const newValue = current + 1;
  localStorage.setItem(STORAGE_KEYS.DAILY_POMODOROS, newValue.toString());
  return newValue;
}

export function saveTimerState(state: any): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.STATE, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save timer state:', e);
  }
}

export function loadTimerState(): any {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.STATE);
    return stored ? JSON.parse(stored) : null;
  } catch (e) {
    return null;
  }
}

