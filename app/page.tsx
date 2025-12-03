'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Timer from '@/components/Timer';
import PomidorControls from '@/components/PomidorControls';
import ProgressBar from '@/components/ProgressBar';
import Settings from '@/components/Settings';
import About from '@/components/About';
import FaviconChanger from '@/components/FaviconChanger';
import Toast from '@/components/Toast';
import { Timer as TimerClass, TimerPhase } from '@/utils/timer';
import { formatTime } from '@/utils/format';
import {
  loadSettings,
  saveSettings,
  shouldResetDailyGoals,
  resetDailyGoals,
  getDailyPomodoros,
  incrementDailyPomodoros,
  saveTimerState,
  loadTimerState,
  TimerSettings,
  DEFAULT_SETTINGS,
} from '@/utils/storage';
import { SoundManager } from '@/utils/sounds';
import { NotificationManager } from '@/utils/notifications';
import { getTranslations, Translations } from '@/utils/locales';

export default function Home() {
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_SETTINGS);
  const [translations, setTranslations] = useState<Translations>(() => getTranslations('es'));
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const timerRef = useRef<TimerClass | null>(null);
  const soundManagerRef = useRef<SoundManager | null>(null);
  const notificationManagerRef = useRef<NotificationManager | null>(null);
  const titleUpdateIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const [timerState, setTimerState] = useState({
    phase: 'work' as TimerPhase,
    timeLeft: 25 * 60,
    isRunning: false,
    currentPomodoro: 1,
    pomodorosCompleted: 0,
    dailyPomodoros: 0,
  });

  useEffect(() => {
    if (!isMounted) return;

    const updateTitle = () => {
      if (!timerRef.current) {
        const phaseNames: Record<TimerPhase, string> = {
          work: translations.work,
          shortBreak: translations.shortBreak,
          longBreak: translations.longBreak,
        };
        const phaseName = phaseNames[timerState.phase];
        const time = formatTime(timerState.timeLeft);
        const statusPrefix = timerState.isRunning ? '▶' : '⏸';
        document.title = `${time} ${statusPrefix} - ${phaseName} | 🍅 Temporizador Pomodoro`;
        return;
      }

      const phaseNames: Record<TimerPhase, string> = {
        work: translations.work,
        shortBreak: translations.shortBreak,
        longBreak: translations.longBreak,
      };

      const timeLeft = timerRef.current.getTimeLeftFromTimestamp();
      const time = formatTime(timeLeft);
      const phaseName = phaseNames[timerState.phase];
      const statusPrefix = timerState.isRunning ? '▶' : '⏸';
      document.title = `${time} ${statusPrefix} - ${phaseName} | 🍅 Temporizador Pomodoro`;
    };

    updateTitle();

    if (timerState.isRunning && timerRef.current) {
      if (titleUpdateIntervalRef.current) {
        clearInterval(titleUpdateIntervalRef.current);
      }
      titleUpdateIntervalRef.current = setInterval(updateTitle, 100);
    } else {
      if (titleUpdateIntervalRef.current) {
        clearInterval(titleUpdateIntervalRef.current);
        titleUpdateIntervalRef.current = null;
      }
    }

    return () => {
      if (titleUpdateIntervalRef.current) {
        clearInterval(titleUpdateIntervalRef.current);
        titleUpdateIntervalRef.current = null;
      }
    };
  }, [isMounted, timerState.phase, timerState.isRunning, timerState.timeLeft, translations]);

  useEffect(() => {
    setIsMounted(true);
    
    const loadedSettings = loadSettings();
    setSettings(loadedSettings);
    setTranslations(getTranslations(loadedSettings.language));
    
    if (shouldResetDailyGoals()) {
      resetDailyGoals();
      setTimerState((prev) => ({ ...prev, dailyPomodoros: 0 }));
    } else {
      setTimerState((prev) => ({ ...prev, dailyPomodoros: getDailyPomodoros() }));
    }
  }, []);

  useEffect(() => {
    soundManagerRef.current = new SoundManager();
    notificationManagerRef.current = new NotificationManager();
    
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }

    return () => {
      soundManagerRef.current?.destroy();
      timerRef.current?.destroy();
    };
  }, []);

  const previousPhaseRef = useRef<TimerPhase>(timerState.phase);

  useEffect(() => {
    if (!isMounted) return;
    
    const savedState = loadTimerState();
    if (savedState) {
      setTimerState((prev) => ({ ...prev, ...savedState }));
      previousPhaseRef.current = savedState.phase || 'work';
    } else {
      setTimerState((prev) => ({
        ...prev,
        timeLeft: settings.workDuration * 60,
      }));
    }
  }, [isMounted, settings.workDuration]);

  useEffect(() => {
    if (!isMounted) return;
    
    if (!timerRef.current) {
      timerRef.current = new TimerClass(
        {
          workDuration: settings.workDuration,
          shortBreakDuration: settings.shortBreakDuration,
          longBreakDuration: settings.longBreakDuration,
          pomodorosPerRound: settings.pomodorosPerRound,
        },
        {
          phase: timerState.phase,
          timeLeft: timerState.timeLeft,
          isRunning: false,
          currentPomodoro: timerState.currentPomodoro,
          pomodorosCompleted: timerState.pomodorosCompleted,
          dailyPomodoros: timerState.dailyPomodoros,
        }
      );

      timerRef.current.setTickCallback(() => {
        const state = timerRef.current!.getState();
        setTimerState(state);
        saveTimerState(state);
      });

      timerRef.current.setPhaseChangeCallback((phase) => {
        const state = timerRef.current!.getState();
        const previousPhase = previousPhaseRef.current;
        
        if (previousPhase === 'work' && phase !== 'work') {
          const newDaily = incrementDailyPomodoros();
          state.dailyPomodoros = newDaily;
        }
        
        previousPhaseRef.current = phase;
        setTimerState(state);
        saveTimerState(state);
        
        if (soundManagerRef.current) {
          soundManagerRef.current.playCompletion();
        }

        if (notificationManagerRef.current) {
          const phaseNames = {
            work: translations.work,
            shortBreak: translations.shortBreak,
            longBreak: translations.longBreak,
          };
          const message = previousPhase === 'work' 
            ? translations.workComplete 
            : translations.breakComplete;
          notificationManagerRef.current.notify(message, { body: phaseNames[phase] });
        }
      });

      timerRef.current.setCompletionCallback(() => {
        const state = timerRef.current!.getState();
        if (state.phase === 'work') {
          setToastMessage(translations.workComplete);
        } else {
          setToastMessage(translations.breakComplete);
        }
      });
    } else {
      timerRef.current.updateConfig({
        workDuration: settings.workDuration,
        shortBreakDuration: settings.shortBreakDuration,
        longBreakDuration: settings.longBreakDuration,
        pomodorosPerRound: settings.pomodorosPerRound,
      });
    }
  }, [isMounted, settings.workDuration, settings.shortBreakDuration, settings.longBreakDuration, settings.pomodorosPerRound, translations]);

  useEffect(() => {
    if (soundManagerRef.current) {
      soundManagerRef.current.setEnabled(settings.soundEnabled);
      soundManagerRef.current.setTickEnabled(settings.tickEnabled);
    }
  }, [settings.soundEnabled, settings.tickEnabled]);

  useEffect(() => {
    if (notificationManagerRef.current) {
      notificationManagerRef.current.setEnabled(settings.notificationsEnabled);
      if (settings.notificationsEnabled) {
        notificationManagerRef.current.requestPermission();
      }
    }
  }, [settings.notificationsEnabled]);

  useEffect(() => {
    if (timerState.isRunning && settings.tickEnabled) {
      soundManagerRef.current?.startTick();
    } else {
      soundManagerRef.current?.stopTick();
    }
  }, [timerState.isRunning, settings.tickEnabled]);

  useEffect(() => {
    setTranslations(getTranslations(settings.language));
  }, [settings.language]);

  const handleStart = useCallback(() => {
    timerRef.current?.start();
    const state = timerRef.current!.getState();
    setTimerState(state);
    saveTimerState(state);
  }, []);

  const handlePause = useCallback(() => {
    timerRef.current?.pause();
    const state = timerRef.current!.getState();
    setTimerState(state);
    saveTimerState(state);
  }, []);

  const handleReset = useCallback(() => {
    timerRef.current?.reset();
    const state = timerRef.current!.getState();
    setTimerState(state);
    saveTimerState(state);
  }, []);

  const handleSkip = useCallback(() => {
    timerRef.current?.skip();
    const state = timerRef.current!.getState();
    setTimerState(state);
    saveTimerState(state);
  }, []);

  const handleSaveSettings = useCallback((newSettings: TimerSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  }, []);

  const getPhaseColor = () => {
    switch (timerState.phase) {
      case 'work':
        return '#d95550';
      case 'shortBreak':
        return '#4a9b8e';
      case 'longBreak':
        return '#457ca3';
      default:
        return '#d95550';
    }
  };

  return (
    <div className="main-container">
      <FaviconChanger phase={timerState.phase} isRunning={timerState.isRunning} />
      
      <header className="header">
        <h1>🍅 Temporizador Pomodoro</h1>
        <div className="header-actions">
          <button className="header-btn" onClick={() => setIsSettingsOpen(true)}>
            {translations.settings}
          </button>
          <button className="header-btn" onClick={() => setIsAboutOpen(true)}>
            {translations.about}
          </button>
        </div>
      </header>

      <Timer
        timeLeft={timerState.timeLeft}
        phase={timerState.phase}
        isRunning={timerState.isRunning}
        translations={translations}
      />

      <PomidorControls
        isRunning={timerState.isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        onSkip={handleSkip}
        translations={translations}
      />

      <ProgressBar
        current={timerState.currentPomodoro}
        total={settings.pomodorosPerRound}
        label={`${translations.round}: ${timerState.currentPomodoro} ${translations.of} ${settings.pomodorosPerRound}`}
        color={getPhaseColor()}
      />

      <ProgressBar
        current={timerState.dailyPomodoros}
        total={settings.pomodorosPerDay}
        label={`${translations.today}: ${timerState.dailyPomodoros} ${translations.of} ${settings.pomodorosPerDay} ${translations.pomodoros}`}
        color={getPhaseColor()}
      />

      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
        translations={translations}
      />

      <About
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        translations={translations}
      />

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}

