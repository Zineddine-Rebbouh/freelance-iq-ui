'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from './Sidebar';
import { NotificationCenter } from '@/components/common/NotificationCenter';
import { ToastContainer, ToastType } from '@/components/common/Toast';
import { Settings, User, Zap } from 'lucide-react';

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
          <div className="flex items-center gap-4">
            <div className="flex md:hidden items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
                <Zap size={16} fill="currentColor" />
              </div>
              <span className="font-bold text-lg">FreelanceIQ</span>
            </div>
            <p className="hidden md:block text-sm text-muted-foreground">Good afternoon, Alex Chen</p>
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <Link
              href="/settings"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title="Settings"
            >
              <Settings size={20} />
            </Link>
            <Link
              href="/login"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title="Profile"
            >
              <User size={20} />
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
