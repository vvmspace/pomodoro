'use client';

import React from 'react';
import { Translations } from '@/utils/locales';

interface AboutProps {
  isOpen: boolean;
  onClose: () => void;
  translations: Translations;
}

export default function About({ isOpen, onClose, translations }: AboutProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{translations.about}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <p>
            El temporizador Pomodoro es una aplicación para la técnica Pomodoro que ayuda
            a gestionar el tiempo de manera eficiente, alternando períodos de trabajo y descanso.
          </p>
          <p>
            La técnica Pomodoro fue desarrollada por Francesco Cirillo a finales de la década de 1980.
            El método utiliza un temporizador para dividir el trabajo en intervalos, tradicionalmente
            de 25 minutos, separados por breves descansos.
          </p>
          <p>
            Esta aplicación fue creada con Next.js.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-primary" onClick={onClose}>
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
          .modal-body p {
            margin-bottom: 1rem;
            line-height: 1.6;
            color: #333;
          }
          .modal-footer {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            padding: 1.5rem;
            border-top: 1px solid #eee;
          }
          .btn-primary {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            background: #d95550;
            color: white;
          }
          .btn-primary:hover {
            background: #c04a45;
          }
        `}</style>
      </div>
    </div>
  );
}

