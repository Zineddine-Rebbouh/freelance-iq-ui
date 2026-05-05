import React from 'react';
import OverviewWidget from './OverviewWidget';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

interface Insight {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  confidence: number;
  action?: string;
}

const insights: Insight[] = [
  {
    id: '1',
    title: 'Skill Gap Alert',
    description: 'You&apos;re missing React expertise for 3 high-paying opportunities. Consider upskilling.',
    icon: <AlertCircle size={16} />,
    confidence: 92,
    action: 'View opportunities',
  },
  {
    id: '2',
    title: 'Market Trend',
    description: 'Node.js demand is up 34% this month. Perfect time to highlight your backend experience.',
    icon: <TrendingUp size={16} />,
    confidence: 88,
    action: 'Update profile',
  },
  {
    id: '3',
    title: 'Timing Insight',
    description: 'Best time to apply is Tuesday-Thursday mornings for higher response rates.',
    icon: <Lightbulb size={16} />,
    confidence: 85,
    action: 'Learn more',
  },
];

export default function AIInsightsWidget() {
  return (
    <OverviewWidget
      title="AI Insights Digest"
      subtitle="Your personalized recommendations"
      isAI={true}
    >
      <div className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="p-3 bg-accent/5 border border-accent/20 rounded-lg hover:bg-accent/10 transition-colors"
          >
            <div className="flex gap-3">
              <div className="flex-shrink-0 mt-0.5 text-accent">
                {insight.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    {insight.title}
                  </h4>
                  <span className="text-xs font-medium text-accent whitespace-nowrap">
                    {insight.confidence}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {insight.description}
                </p>
                {insight.action && (
                  <button className="text-xs font-medium text-accent hover:underline mt-2">
                    {insight.action} →
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </OverviewWidget>
  );
}
