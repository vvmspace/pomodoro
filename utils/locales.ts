export type Locale = 'es' | 'en';

export interface Translations {
  work: string;
  shortBreak: string;
  longBreak: string;
  start: string;
  pause: string;
  reset: string;
  skip: string;
  settings: string;
  about: string;
  sound: string;
  tick: string;
  notifications: string;
  workDuration: string;
  shortBreakDuration: string;
  longBreakDuration: string;
  pomodorosPerRound: string;
  pomodorosPerDay: string;
  language: string;
  minutes: string;
  pomodoros: string;
  of: string;
  today: string;
  round: string;
  close: string;
  workComplete: string;
  breakComplete: string;
  roundComplete: string;
}

export const translations: Record<Locale, Translations> = {
  es: {
    work: 'Trabajo',
    shortBreak: 'Descanso corto',
    longBreak: 'Descanso largo',
    start: 'Iniciar',
    pause: 'Pausa',
    reset: 'Reiniciar',
    skip: 'Saltar',
    settings: 'Configuración',
    about: 'Acerca de',
    sound: 'Sonido',
    tick: 'Tic',
    notifications: 'Notificaciones',
    workDuration: 'Duración del trabajo',
    shortBreakDuration: 'Duración del descanso corto',
    longBreakDuration: 'Duración del descanso largo',
    pomodorosPerRound: 'Pomodoros por ronda',
    pomodorosPerDay: 'Pomodoros por día',
    language: 'Idioma',
    minutes: 'minutos',
    pomodoros: 'pomodoros',
    of: 'de',
    today: 'Hoy',
    round: 'Ronda',
    close: 'Cerrar',
    workComplete: '¡Trabajo completado!',
    breakComplete: '¡Descanso completado!',
    roundComplete: '¡Ronda completada!',
  },
  en: {
    work: 'Work',
    shortBreak: 'Short Break',
    longBreak: 'Long Break',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    skip: 'Skip',
    settings: 'Settings',
    about: 'About',
    sound: 'Sound',
    tick: 'Tick',
    notifications: 'Notifications',
    workDuration: 'Work Duration',
    shortBreakDuration: 'Short Break Duration',
    longBreakDuration: 'Long Break Duration',
    pomodorosPerRound: 'Pomodoros per Round',
    pomodorosPerDay: 'Pomodoros per Day',
    language: 'Language',
    minutes: 'minutes',
    pomodoros: 'pomodoros',
    of: 'of',
    today: 'Today',
    round: 'Round',
    close: 'Close',
    workComplete: 'Work complete!',
    breakComplete: 'Break complete!',
    roundComplete: 'Round complete!',
  },
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale] || translations.es;
}

