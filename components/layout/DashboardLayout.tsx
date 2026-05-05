'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from './Sidebar';
import { NotificationCenter } from '@/components/common/NotificationCenter';
import { ToastContainer, ToastType } from '@/components/common/Toast';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    // Show sample notifications on first mount
    const timer = setTimeout(() => {
      setToasts([
        {
          id: '1',
          type: 'success',
          title: 'Invoice Paid',
          message: 'TechCorp paid invoice INV-001 for $3,500',
        },
      ]);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="border-b border-border bg-card px-6 py-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-muted-foreground">Good afternoon, Alex Chen</p>
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <Link
              href="/settings"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title="Settings"
            >
              ⚙️
            </Link>
            <Link
              href="/login"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title="Profile"
            >
              👤
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
}
