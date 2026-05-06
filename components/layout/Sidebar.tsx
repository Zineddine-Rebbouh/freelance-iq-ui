'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  TrendingUp,
  Zap,
  Wallet,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  Menu,
  X,
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Pipeline', href: '/pipeline', icon: TrendingUp },
  { label: 'Pro Studio', href: '/ai-studio', icon: Zap },
  { label: 'Earnings', href: '/earnings', icon: Wallet },
  { label: 'Interviews', href: '/interviews', icon: MessageSquare },
  { label: 'Clients', href: '/clients', icon: Users },
  { label: 'Market Intel', href: '/market-intel', icon: BarChart3 },
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Help', href: '/help', icon: HelpCircle },
];

export default function Sidebar({ open, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-md hover:bg-muted"
        aria-label="Toggle sidebar"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar — minimal: icon + label only, no card effect */}
      <aside
        className={cn(
          'fixed md:relative z-40 w-56 h-screen bg-background border-r border-border flex flex-col transition-transform duration-300 ease-in-out',
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Logo/Brand — minimal */}
        <div className="px-5 py-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-primary rounded flex items-center justify-center text-white">
              <Zap size={16} fill="currentColor" />
            </div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">FreelanceIQ</h1>
          </div>
          <p className="label-sm text-muted-foreground ml-9">Smart Job Tracking</p>
        </div>

        {/* Navigation — icon + label, no bg on inactive, indigo left-border + text on active */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors rounded-md relative',
                  active
                    ? 'text-primary bg-transparent border-l-[3px] border-l-primary -ml-px pl-[calc(0.75rem-1px)]'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border-l-[3px] border-l-transparent -ml-px pl-[calc(0.75rem-1px)]'
                )}
                onClick={() => {
                  // Close sidebar on mobile after navigation
                  if (typeof window !== 'undefined' && window.innerWidth < 768) {
                    onToggle();
                  }
                }}
              >
                <Icon size={18} className="flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 text-[11px] text-muted-foreground">
          <p>© 2025 FreelanceIQ</p>
        </div>
      </aside>
    </>
  );
}
