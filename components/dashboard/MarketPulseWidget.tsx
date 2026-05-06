import React from 'react';
import OverviewWidget from './OverviewWidget';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Skill {
  name: string;
  demand: number;
  change: number;
  salaryRange: string;
}

interface MarketSignal {
  title: string;
  description: string;
  type: 'positive' | 'neutral' | 'warning';
}

const trendingSkills: Skill[] = [
  { name: 'TypeScript', demand: 92, change: 12, salaryRange: '$120-160K' },
  { name: 'React', demand: 88, change: 8, salaryRange: '$110-150K' },
  { name: 'Python', demand: 86, change: -2, salaryRange: '$100-140K' },
  { name: 'Next.js', demand: 84, change: 18, salaryRange: '$115-155K' },
  { name: 'AWS', demand: 82, change: 5, salaryRange: '$125-165K' },
];

const marketSignals: MarketSignal[] = [
  {
    title: 'Remote Surge',
    description: '67% of opportunities are remote',
    type: 'positive',
  },
  {
    title: 'Competition Rising',
    description: 'Average applications per job up 15%',
    type: 'warning',
  },
  {
    title: 'Rate Stability',
    description: 'Market rates holding steady',
    type: 'neutral',
  },
];

export default function MarketPulseWidget() {
  return (
    <OverviewWidget
      title="Market Pulse"
      subtitle="Trending skills and market signals"
      isAI={false}
    >
      <div className="space-y-4">
        {/* Trending Skills */}
        <div>
          <h3 className="label-sm text-foreground mb-3">
            Top Trending Skills
          </h3>
          <div className="space-y-3">
            {trendingSkills.map((skill) => (
              <div key={skill.name} className="text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">
                    {skill.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">
                      {skill.demand}%
                    </span>
                    {skill.change > 0 ? (
                      <span className="text-success flex items-center">
                        <TrendingUp size={12} className="mr-0.5" />
                        +{skill.change}%
                      </span>
                    ) : (
                      <span className="text-danger flex items-center">
                        <TrendingDown size={12} className="mr-0.5" />
                        {skill.change}%
                      </span>
                    )}
                  </div>
                </div>
                {/* Fixed: demand bar now has inner fill */}
                <div className="w-full bg-muted rounded h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded transition-all"
                    style={{ width: `${skill.demand}%` }}
                  />
                </div>
                <p className="text-muted-foreground mt-1">{skill.salaryRange}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Market Signals */}
        <div className="pt-2 border-t border-border">
          <h3 className="label-sm text-foreground mb-3">
            Market Signals
          </h3>
          <div className="space-y-2">
            {marketSignals.map((signal) => {
              const bgColor = {
                positive: 'bg-success/5',
                neutral: 'bg-muted/50',
                warning: 'bg-warning/5',
              }[signal.type];

              const borderColor = {
                positive: 'border-success/15',
                neutral: 'border-border',
                warning: 'border-warning/15',
              }[signal.type];

              return (
                <div
                  key={signal.title}
                  className={cn(
                    'p-2.5 rounded-lg border text-xs',
                    bgColor,
                    borderColor
                  )}
                >
                  <p className="font-medium text-foreground">{signal.title}</p>
                  <p className="text-muted-foreground mt-0.5">
                    {signal.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Link to full Market Intel */}
        <Link
          href="/market-intel"
          className="block text-center text-xs font-medium text-accent hover:underline pt-2"
        >
          View full Market Intelligence →
        </Link>
      </div>
    </OverviewWidget>
  );
}
