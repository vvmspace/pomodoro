'use client';

import React, { useState, useEffect } from 'react';
import { TimerSettings, DEFAULT_SETTINGS } from '@/utils/storage';
import { Translations } from '@/utils/locales';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  onSave: (settings: TimerSettings) => void;
  translations: Translations;
}

export default function Settings({
  isOpen,
  onClose,
  settings: initialSettings,
  onSave,
  translations,
}: SettingsProps) {
  const [settings, setSettings] = useState<TimerSettings>(initialSettings);

  useEffect(() => {
    setSettings(initialSettings);
  }, [initialSettings]);

  const handleChange = (key: keyof TimerSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(settings);
    onClose();
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{translations.settings}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="setting-group">
            <label>{translations.workDuration} ({translations.minutes})</label>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.workDuration}
              onChange={(e) => handleChange('workDuration', parseInt(e.target.value, 10))}
            />
          </div>
          <div className="setting-group">
            <label>{translations.shortBreakDuration} ({translations.minutes})</label>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.shortBreakDuration}
              onChange={(e) => handleChange('shortBreakDuration', parseInt(e.target.value, 10))}
            />
          </div>
          <div className="setting-group">
            <label>{translations.longBreakDuration} ({translations.minutes})</label>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.longBreakDuration}
              onChange={(e) => handleChange('longBreakDuration', parseInt(e.target.value, 10))}
            />
          </div>
          <div className="setting-group">
            <label>{translations.pomodorosPerRound}</label>
            <input
              type="number"
              min="1"
              max="20"
              value={settings.pomodorosPerRound}
              onChange={(e) => handleChange('pomodorosPerRound', parseInt(e.target.value, 10))}
            />
          </div>
          <div className="setting-group">
            <label>{translations.pomodorosPerDay}</label>
            <input
              type="number"
              min="1"
              max="50"
              value={settings.pomodorosPerDay}
              onChange={(e) => handleChange('pomodorosPerDay', parseInt(e.target.value, 10))}
            />
          </div>
          <div className="setting-group">
            <label>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => handleChange('soundEnabled', e.target.checked)}
              />
              {translations.sound}
            </label>
          </div>
          <div className="setting-group">
            <label>
              <input
                type="checkbox"
                checked={settings.tickEnabled}
                onChange={(e) => handleChange('tickEnabled', e.target.checked)}
              />
              {translations.tick}
            </label>
          </div>
          <div className="setting-group">
            <label>
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(e) => handleChange('notificationsEnabled', e.target.checked)}
              />
              {translations.notifications}
            </label>
          </div>
          <div className="setting-group">
            <label>{translations.language}</label>
            <select
              value={settings.language}
              onChange={(e) => handleChange('language', e.target.value as 'es' | 'en')}
            >
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleReset}>
            {translations.reset}
          </button>
          <button className="btn-primary" onClick={handleSave}>
            {translations.close}
          </button>
        </div>
        <style jsx>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            overflow-y: auto;
            padding: 1rem;
          }
          .modal-content {
            position: relative;
            background: white;
            border-radius: 8px;
            max-width: 500px;
            width: 100%;
            max-height: calc(100vh - 2rem);
            overflow-y: auto;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            margin: auto;
          }
          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
          }
          .modal-header h2 {
            margin: 0;
            font-size: 1.5rem;
          }
          .close-btn {
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #999;
            line-height: 1;
          }
          .close-btn:hover {
            color: #333;
          }
          .modal-body {
            padding: 1.5rem;
          }
          .setting-group {
            margin-bottom: 1.5rem;
          }
          .setting-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: #333;
          }
          .setting-group input[type="number"],
          .setting-group select {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 1rem;
          }
          .setting-group input[type="checkbox"] {
            margin-right: 0.5rem;
          }
          .modal-footer {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            padding: 1.5rem;
            border-top: 1px solid #eee;
          }
          .btn-primary,
          .btn-secondary {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
          }
          .btn-primary {
            background: #d95550;
            color: white;
          }
          .btn-primary:hover {
            background: #c04a45;
          }
          .btn-secondary {
            background: #f5f5f5;
            color: #333;
          }
          .btn-secondary:hover {
            background: #e0e0e0;
          }
        `}</style>
      </div>
    </div>
  );
}

