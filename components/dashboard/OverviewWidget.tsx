import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface OverviewWidgetProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  isAI?: boolean;
}

export default function OverviewWidget({
  title,
  subtitle,
  children,
  className,
  isAI = false,
}: OverviewWidgetProps) {
  return (
    <Card
      className={cn(
        'p-6 rounded-lg border border-border',
        isAI && 'border-l-4 border-l-accent',
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        {isAI && (
          <div className="px-2 py-1 bg-accent/10 rounded text-xs font-medium text-accent">
            AI
          </div>
        )}
      </div>
      <div className="space-y-3">{children}</div>
    </Card>
  );
}
