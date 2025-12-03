'use client';

import React from 'react';
import { formatTime } from '@/utils/format';
import { Translations } from '@/utils/locales';

interface TimerProps {
  timeLeft: number;
  phase: 'work' | 'shortBreak' | 'longBreak';
  isRunning: boolean;
  translations: Translations;
}

export default function Timer({ timeLeft, phase, isRunning, translations }: TimerProps) {
  const getPhaseColor = () => {
    switch (phase) {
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

  const getPhaseName = () => {
    switch (phase) {
      case 'work':
        return translations.work;
      case 'shortBreak':
        return translations.shortBreak;
      case 'longBreak':
        return translations.longBreak;
      default:
        return '';
    }
  };

  return (
    <div className="timer-container">
      <div className="timer-phase" style={{ color: getPhaseColor() }}>
        {getPhaseName()}
      </div>
      <div className="timer-display" style={{ color: getPhaseColor() }}>
        {formatTime(timeLeft)}
      </div>
      <style jsx>{`
        .timer-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 300px;
          padding: 2rem;
        }
        .timer-phase {
          font-size: 1.5rem;
          font-weight: 500;
          margin-bottom: 1rem;
          text-align: center;
        }
        .timer-display {
          font-size: 6rem;
          font-weight: 300;
          font-variant-numeric: tabular-nums;
          line-height: 1;
          text-align: center;
        }
        @media (max-width: 768px) {
          .timer-display {
            font-size: 4rem;
          }
          .timer-phase {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
}

