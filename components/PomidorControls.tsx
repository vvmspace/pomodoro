'use client';

import React from 'react';

interface PomidorControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
  translations: {
    start: string;
    pause: string;
    reset: string;
    skip: string;
  };
}

export default function PomidorControls({
  isRunning,
  onStart,
  onPause,
  onReset,
  onSkip,
  translations,
}: PomidorControlsProps) {
  return (
    <div className="controls-container">
      <button className="control-btn primary" onClick={isRunning ? onPause : onStart}>
        {isRunning ? translations.pause : translations.start}
      </button>
      <button className="control-btn" onClick={onReset}>
        {translations.reset}
      </button>
      <button className="control-btn" onClick={onSkip}>
        {translations.skip}
      </button>
      <style jsx>{`
        .controls-container {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin: 2rem 0;
        }
        .control-btn {
          padding: 0.75rem 2rem;
          font-size: 1rem;
          border: 2px solid #ddd;
          background: white;
          color: #333;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .control-btn:hover {
          background: #f5f5f5;
          border-color: #bbb;
        }
        .control-btn.primary {
          background: #d95550;
          color: white;
          border-color: #d95550;
        }
        .control-btn.primary:hover {
          background: #c04a45;
          border-color: #c04a45;
        }
        @media (max-width: 768px) {
          .control-btn {
            padding: 0.6rem 1.5rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
}

