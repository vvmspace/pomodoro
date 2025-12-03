'use client';

import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  label: string;
  color?: string;
}

export default function ProgressBar({ current, total, label, color = '#d95550' }: ProgressBarProps) {
  const percentage = total > 0 ? Math.min((current / total) * 100, 100) : 0;

  return (
    <div className="progress-container">
      <div className="progress-label">{label}</div>
      <div className="progress-bar-wrapper">
        <div className="progress-bar-fill" style={{ width: `${percentage}%`, backgroundColor: color }} />
      </div>
      <div className="progress-text">
        {current} de {total}
      </div>
      <style jsx>{`
        .progress-container {
          margin: 1rem 0;
        }
        .progress-label {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 0.5rem;
        }
        .progress-bar-wrapper {
          width: 100%;
          height: 8px;
          background-color: #e0e0e0;
          border-radius: 4px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          transition: width 0.3s ease;
          border-radius: 4px;
        }
        .progress-text {
          font-size: 0.85rem;
          color: #888;
          margin-top: 0.25rem;
          text-align: right;
        }
      `}</style>
    </div>
  );
}

