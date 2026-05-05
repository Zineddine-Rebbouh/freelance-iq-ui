'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Trash2, CheckCircle2, AlertCircle, Info, MessageSquare, TrendingUp, Clock } from 'lucide-react';
import { X } from 'lucide-react';

const NOTIFICATION_TYPES = {
  success: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10' },
  warning: { icon: AlertCircle, color: 'text-warning', bg: 'bg-warning/10' },
  info: { icon: Info, color: 'text-primary', bg: 'bg-primary/10' },
  message: { icon: MessageSquare, color: 'text-accent', bg: 'bg-accent/10' },
  analytics: { icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/10' },
};

const DUMMY_NOTIFICATIONS = [
  {
    id: '1',
    type: 'success',
    title: 'Proposal Sent Successfully',
    message: 'Your proposal for "E-commerce Platform Development" has been sent to TechCorp Ltd.',
    timestamp: '2 minutes ago',
    read: false,
  },
  {
    id: '2',
    type: 'message',
    title: 'New Client Message',
    message: 'Sarah Johnson replied to your proposal: "Can you start next week?"',
    timestamp: '15 minutes ago',
    read: false,
  },
  {
    id: '3',
    type: 'analytics',
    title: 'Profile Views Increased',
    message: 'Your profile was viewed 23 times this week - highest in 3 months!',
    timestamp: '1 hour ago',
    read: false,
  },
  {
    id: '4',
    type: 'warning',
    title: 'Invoice Due Soon',
    message: 'Invoice INV-2024-0156 from TechCorp is due in 3 days.',
    timestamp: '3 hours ago',
    read: true,
  },
  {
    id: '5',
    type: 'info',
    title: 'Platform Update',
    message: 'Upwork has updated their proposal guidelines. Review new rules to stay compliant.',
    timestamp: '5 hours ago',
    read: true,
  },
  {
    id: '6',
    type: 'success',
    title: 'Job Interview Scheduled',
    message: 'Interview scheduled with SaaSCo for "Full Stack Developer" on May 15 at 2 PM EST',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: '7',
    type: 'message',
    title: 'Feedback Received',
    message: 'Client TechCorp left a 5-star review: "Excellent work and great communication!"',
    timestamp: '2 days ago',
    read: true,
  },
  {
    id: '8',
    type: 'analytics',
    title: 'Weekly Earnings Report',
    message: 'You earned $2,450 this week. See your earnings breakdown in the dashboard.',
    timestamp: '2 days ago',
    read: true,
  },
];

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState(DUMMY_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-start md:justify-end">
      <div className="bg-card border border-border rounded-t-xl md:rounded-xl w-full md:w-96 max-h-[90vh] overflow-hidden flex flex-col shadow-lg md:m-4 md:mt-16">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Notifications</h2>
            {unreadCount > 0 && (
              <Badge className="bg-danger text-white">{unreadCount}</Badge>
            )}
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="overflow-y-auto flex-1">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="w-12 h-12 text-muted-foreground/30 mb-3" />
              <p className="text-muted-foreground">No notifications yet</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map(notification => {
                const notifConfig = NOTIFICATION_TYPES[notification.type as keyof typeof NOTIFICATION_TYPES];
                const Icon = notifConfig.icon;

                return (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-muted/30 transition-colors cursor-pointer ${
                      !notification.read ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => handleMarkAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg flex-shrink-0 ${notifConfig.bg}`}>
                        <Icon className={`w-5 h-5 ${notifConfig.color}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-foreground text-sm leading-tight">
                            {notification.title}
                          </h3>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(notification.id);
                            }}
                            className="text-muted-foreground hover:text-foreground flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {notification.timestamp}
                          </span>
                          {!notification.read && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="sticky bottom-0 bg-card border-t border-border p-3 flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleMarkAllAsRead}
              className="flex-1 text-xs"
            >
              Mark all as read
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleClearAll}
              className="flex-1 text-xs text-danger hover:text-danger"
            >
              Clear all
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
