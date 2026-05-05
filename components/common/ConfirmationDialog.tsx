'use client';

import React from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'info',
  isLoading = false,
}: ConfirmationDialogProps) {
  const variantStyles = {
    danger: 'text-danger',
    warning: 'text-warning',
    info: 'text-primary',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="py-4">
        <p className={`text-sm ${variantStyles[variant]}`}>{message}</p>
      </div>

      <div slot="footer" className="flex gap-3 justify-end">
        <Button variant="outline" onClick={onClose} disabled={isLoading}>
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          className={variant === 'danger' ? 'bg-danger hover:bg-danger/90' : ''}
        >
          {isLoading ? 'Please wait...' : confirmText}
        </Button>
      </div>
    </Modal>
  );
}
