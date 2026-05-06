'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Briefcase, Mic, DollarSign, Lightbulb, AlertTriangle, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'opportunity' | 'interview' | 'earnings' | 'insight' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  action?: {
    label: string;
    href: string;
  };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'opportunity',
    title: 'New High-Match Opportunity',
    message: 'React Senior Developer role matches 94% of your profile',
    timestamp: '2 hours ago',
    read: false,
    action: { label: 'View', href: '/pipeline' },
  },
  {
    id: '2',
    type: 'interview',
    title: 'Interview Prep Ready',
    message: 'Your interview brief is ready for TechCorp discussion',
    timestamp: '1 day ago',
    read: false,
    action: { label: 'Prepare', href: '/interviews' },
  },
  {
    id: '3',
    type: 'alert',
    title: 'Revenue Gap Alert',
    message: 'Your pipeline suggests a likely income gap in weeks 6–8',
    timestamp: '2 days ago',
    read: true,
    action: { label: 'Review', href: '/earnings' },
  },
  {
    id: '4',
    type: 'insight',
    title: 'Market Intelligence',
    message: 'Demand for Next.js increased 34% in your target market',
    timestamp: '3 days ago',
    read: true,
    action: { label: 'View Roadmap', href: '/market-intel' },
  },
];

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getTypeIcon = (type: Notification['type']) => {
    const icons: Record<Notification['type'], React.ReactNode> = {
      opportunity: <Briefcase size={16} />,
      interview: <Mic size={16} />,
      earnings: <DollarSign size={16} />,
      insight: <Lightbulb size={16} />,
      alert: <AlertTriangle size={16} />,
    };
    return icons[type];
  };

  const getTypeColor = (type: Notification['type']) => {
    const colors: Record<Notification['type'], string> = {
      opportunity: 'bg-primary/10 text-primary',
      interview: 'bg-accent/10 text-accent',
      earnings: 'bg-success/10 text-success',
      insight: 'bg-warning/10 text-warning',
      alert: 'bg-danger/10 text-danger',
    };
    return colors[type];
  };

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-muted transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-danger text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-card border border-border rounded-lg shadow-lg z-40">
          {/* Header */}
          <div className="border-b border-border p-4">
            <h3 className="font-semibold">Notifications</h3>
            {unreadCount > 0 && (
              <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`border-b border-border p-4 hover:bg-muted/50 transition-colors ${
                    !notification.read ? 'bg-primary/5' : ''
                  }`}
                >
                  <div className="flex gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(notification.type)}`}>
                      {getTypeIcon(notification.type)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-medium text-sm">{notification.title}</p>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                        <div className="flex gap-2">
                          {notification.action && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                markAsRead(notification.id);
                                setIsOpen(false);
                                // Navigation would happen here
                              }}
                            >
                              {notification.action.label}
                            </Button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="text-muted-foreground hover:text-foreground text-lg"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">No notifications yet</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-border p-4 text-center">
              <Button variant="outline" size="sm" className="w-full">
                View All Notifications
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
