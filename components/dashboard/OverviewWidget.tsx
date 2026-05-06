import React from 'react';
import { cn } from '@/lib/utils';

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
    <div
      className={cn(
        isAI ? 'card-ai' : 'card-clean',
        className
      )}
    >
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="heading-md text-foreground">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>

      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
