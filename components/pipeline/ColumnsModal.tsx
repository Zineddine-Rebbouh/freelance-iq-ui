'use client';

import React, { useState } from 'react';
import { X, Columns3, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ColumnsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (columns: any) => void;
}

export function ColumnsModal({ isOpen, onClose, onApply }: ColumnsModalProps) {
  const [columns, setColumns] = useState([
    { id: 'company', label: 'Company', visible: true },
    { id: 'title', label: 'Job Title', visible: true },
    { id: 'budget', label: 'Budget', visible: true },
    { id: 'matchScore', label: 'AI Match Score', visible: true },
    { id: 'platform', label: 'Platform', visible: true },
    { id: 'posted', label: 'Posted Date', visible: true },
    { id: 'deadline', label: 'Deadline', visible: false },
    { id: 'skills', label: 'Required Skills', visible: false },
    { id: 'description', label: 'Description', visible: false },
  ]);

  const handleToggleColumn = (id: string) => {
    setColumns(prev =>
      prev.map(col => col.id === id ? { ...col, visible: !col.visible } : col)
    );
  };

  const handleApply = () => {
    onApply(columns);
    onClose();
  };

  const handleReset = () => {
    setColumns(prev =>
      prev.map(col => ({
        ...col,
        visible: ['company', 'title', 'budget', 'matchScore', 'platform', 'posted'].includes(col.id)
      }))
    );
  };

  if (!isOpen) return null;

  const visibleCount = columns.filter(c => c.visible).length;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-lg max-w-md w-full border border-border">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Columns3 className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Select Columns</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 max-h-96 overflow-y-auto">
          <p className="text-xs text-muted-foreground mb-4">Showing {visibleCount} of {columns.length} columns</p>
          
          <div className="space-y-2">
            {columns.map(column => (
              <label key={column.id} className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={column.visible}
                  onChange={() => handleToggleColumn(column.id)}
                  className="w-4 h-4 rounded border-border text-primary"
                />
                <GripVertical className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm font-medium text-foreground flex-1">{column.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-4 flex gap-3">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1 bg-primary hover:bg-primary/90">
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}
