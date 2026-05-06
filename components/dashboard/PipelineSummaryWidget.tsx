import React from 'react';
import OverviewWidget from './OverviewWidget';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';

interface PipelineStage {
  stage: string;
  count: number;
  color: string;
}

const stages: PipelineStage[] = [
  { stage: 'Discovered', count: 24, color: 'bg-primary' },
  { stage: 'Saved', count: 18, color: 'bg-blue-500' },
  { stage: 'Applied', count: 12, color: 'bg-purple-500' },
  { stage: 'Interviewed', count: 5, color: 'bg-accent' },
  { stage: 'Offered', count: 2, color: 'bg-success' },
];

export default function PipelineSummaryWidget() {
  const total = stages.reduce((sum, stage) => sum + stage.count, 0);

  return (
    <OverviewWidget
      title="Pipeline Summary"
      subtitle="Opportunities by stage"
    >
      <div className="space-y-3">
        {stages.map((stage) => {
          const percentage = (stage.count / total) * 100;
          return (
            <div key={stage.stage}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-foreground">
                  {stage.stage}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stage.count}
                </span>
              </div>
              <Progress value={percentage} className="h-1.5" />
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-foreground">Total</span>
          <span className="text-lg font-bold text-primary">{total}</span>
        </div>
        <Link
          href="/pipeline"
          className="block text-center text-xs font-medium text-primary hover:underline mt-3"
        >
          View Pipeline →
        </Link>
      </div>
    </OverviewWidget>
  );
}
