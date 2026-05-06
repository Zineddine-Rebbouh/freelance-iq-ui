'use client';

import React, { useState } from 'react';
import OverviewWidget from './OverviewWidget';
import { AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Task {
  id: string;
  title: string;
  dueTime: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Follow up with Acme Corp',
    dueTime: 'Today at 2:00 PM',
    priority: 'high',
    completed: false,
  },
  {
    id: '2',
    title: 'Submit proposal for DevStart',
    dueTime: 'Today at 5:00 PM',
    priority: 'high',
    completed: false,
  },
  {
    id: '3',
    title: 'Review interview feedback',
    dueTime: 'Tomorrow',
    priority: 'medium',
    completed: false,
  },
  {
    id: '4',
    title: 'Update portfolio with latest project',
    dueTime: 'This week',
    priority: 'low',
    completed: true,
  },
];

const priorityConfig = {
  high: {
    bg: 'bg-danger/5',
    border: 'border-danger/15',
    text: 'text-danger',
    icon: AlertCircle,
  },
  medium: {
    bg: 'bg-warning/5',
    border: 'border-warning/15',
    text: 'text-warning',
    icon: Clock,
  },
  low: {
    bg: 'bg-muted/50',
    border: 'border-border',
    text: 'text-muted-foreground',
    icon: CheckCircle2,
  },
};

export default function TodaysTasksWidget() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <OverviewWidget
      title="Today's Tasks"
      subtitle={`${activeTasks.length} active, ${completedTasks.length} completed`}
    >
      <div className="space-y-2">
        {activeTasks.map((task) => {
          const config = priorityConfig[task.priority];
          return (
            <div
              key={task.id}
              className={cn(
                'p-3 rounded-lg border transition-colors hover:opacity-80 cursor-pointer',
                config.bg,
                config.border
              )}
              onClick={() => toggleTask(task.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex-shrink-0 ${config.text}`}>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded cursor-pointer accent-primary"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {task.dueTime}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {completedTasks.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="label-sm text-muted-foreground mb-2">
            Completed ({completedTasks.length})
          </p>
          {completedTasks.map((task) => (
            <div
              key={task.id}
              className="p-2 text-xs text-muted-foreground line-through opacity-60 cursor-pointer hover:opacity-80"
              onClick={() => toggleTask(task.id)}
            >
              {task.title}
            </div>
          ))}
        </div>
      )}
    </OverviewWidget>
  );
}
