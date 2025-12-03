'use client';

import React, { useEffect } from 'react';
import { TimerPhase } from '@/utils/timer';

interface FaviconChangerProps {
  phase: TimerPhase;
  isRunning: boolean;
}

export default function FaviconChanger({ phase, isRunning }: FaviconChangerProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const getFaviconColor = () => {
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

    const getTitle = () => {
      const phaseNames = {
        work: 'Trabajo',
        shortBreak: 'Descanso corto',
        longBreak: 'Descanso largo',
      };
      return `${phaseNames[phase]} - Temporizador Pomodoro`;
    };

    document.title = getTitle();

    const updateFavicon = () => {
      const color = getFaviconColor();
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(16, 16, 14, 0, 2 * Math.PI);
        ctx.fill();
        
        if (isRunning) {
          ctx.fillStyle = 'white';
          ctx.font = 'bold 20px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('●', 16, 16);
        }
      }

      const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement || document.createElement('link');
      link.type = 'image/png';
      link.rel = 'shortcut icon';
      link.href = canvas.toDataURL();
      document.getElementsByTagName('head')[0].appendChild(link);
    };

    updateFavicon();
  }, [phase, isRunning]);

  return null;
}

