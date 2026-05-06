'use client';

import React, { useState } from 'react';
import OverviewWidget from './OverviewWidget';
import { Lightbulb, TrendingUp, AlertCircle, X } from 'lucide-react';
import Link from 'next/link';

interface Insight {
  id: string;
  title: string;
  description: string;
  detail: string;
  icon: React.ReactNode;
  confidence: number;
  action?: string;
  actionHref?: string;
}

const insights: Insight[] = [
  {
    id: '1',
    title: 'Skill Gap Alert',
    description: 'You\'re missing React expertise for 3 high-paying opportunities. Consider upskilling.',
    detail: 'Three opportunities posted this week specifically require React + Next.js + TypeScript. Your profile currently lists React at intermediate level. Upgrading to advanced and adding Next.js certification could increase your match score by 15-20% for these roles.',
    icon: <AlertCircle size={16} />,
    confidence: 92,
    action: 'View opportunities',
    actionHref: '/pipeline',
  },
  {
    id: '2',
    title: 'Market Trend',
    description: 'Node.js demand is up 34% this month. Perfect time to highlight your backend experience.',
    detail: 'Analysis of 2,450 new job postings shows Node.js appearing in 68% of full-stack roles, up from 51% last month. Your existing Node.js experience positions you well — consider updating your CV summary to lead with backend capabilities.',
    icon: <TrendingUp size={16} />,
    confidence: 88,
    action: 'Update profile',
    actionHref: '/settings',
  },
  {
    id: '3',
    title: 'Timing Insight',
    description: 'Best time to apply is Tuesday-Thursday mornings for higher response rates.',
    detail: 'Based on 6 months of application data, proposals submitted Tuesday-Thursday between 8-11am receive 42% more responses than those sent on weekends. Your next best window is tomorrow morning.',
    icon: <Lightbulb size={16} />,
    confidence: 85,
    action: 'Learn more',
    actionHref: '/market-intel',
  },
];

export default function InsightsWidget() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <OverviewWidget
      title="Insights Digest"
      subtitle="Your personalized recommendations"
      isAI={false}
    >
      <div className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="p-3 bg-[var(--ai-bg)] border border-[var(--border)] rounded-lg hover:border-[var(--ai-border)]/40 transition-colors cursor-pointer"
            onClick={() => setExpandedId(expandedId === insight.id ? null : insight.id)}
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
                  <span className="match-pill bg-accent/10 text-accent">
                    {insight.confidence}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {insight.description}
                </p>

                {/* Expanded detail */}
                {expandedId === insight.id && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-foreground leading-relaxed mb-3">
                      {insight.detail}
                    </p>
                  </div>
                )}

                {insight.action && insight.actionHref && (
                  <Link
                    href={insight.actionHref}
                    className="inline-block text-xs font-medium text-accent hover:underline mt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {insight.action} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </OverviewWidget>
  );
}
