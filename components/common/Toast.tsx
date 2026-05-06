'use client';

import React, { useEffect } from 'react';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onClose: (id: string) => void;
}

export function Toast({ id, type, title, message, duration = 5000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const bgColors = {
    success: 'bg-success/10 border-success/30',
    error: 'bg-danger/10 border-danger/30',
    info: 'bg-primary/10 border-primary/30',
    warning: 'bg-warning/10 border-warning/30',
  };

  const textColors = {
    success: 'text-success',
    error: 'text-danger',
    info: 'text-primary',
    warning: 'text-warning',
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
  };

  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg border ${bgColors[type]} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={textColors[type]}>{icons[type]}</div>
      <div className="flex-1">
        <p className={`font-medium ${textColors[type]}`}>{title}</p>
        {message && <p className="text-sm text-foreground mt-1">{message}</p>}
      </div>
      <button
        onClick={() => onClose(id)}
        className={`mt-1 ${textColors[type]} hover:opacity-70 transition-opacity`}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Array<ToastProps & { id: string }>;
  onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-3 max-w-sm">
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  );
}
