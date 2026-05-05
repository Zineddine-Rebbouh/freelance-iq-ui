import React from 'react';
import OverviewWidget from './OverviewWidget';
import { Progress } from '@/components/ui/progress';
import { TrendingUp } from 'lucide-react';

export default function RevenueSummaryWidget() {
  const currentMonth = 8500;
  const target = 12000;
  const percentage = (currentMonth / target) * 100;
  const difference = target - currentMonth;

  return (
    <OverviewWidget
      title="Revenue Snapshot"
      subtitle="Current month vs target"
    >
      <div className="space-y-4">
        {/* Current vs Target */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-primary-light rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Current Month</p>
            <p className="text-2xl font-bold text-primary font-display">
              ${(currentMonth / 1000).toFixed(1)}K
            </p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Target</p>
            <p className="text-2xl font-bold text-foreground font-display">
              ${(target / 1000).toFixed(1)}K
            </p>
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">
              {percentage.toFixed(0)}%
            </span>
          </div>
          <Progress value={percentage} className="h-2" />
        </div>

        {/* Remaining */}
        <div className="flex items-center gap-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
          <TrendingUp size={16} className="text-warning flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Remaining to target</p>
            <p className="text-sm font-semibold text-foreground">
              ${difference.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Top Client */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Top Client</p>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">TC</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Tech Corp</p>
            <p className="text-xs text-muted-foreground">$3,200 this month</p>
          </div>
        </div>
      </div>
    </OverviewWidget>
  );
}
