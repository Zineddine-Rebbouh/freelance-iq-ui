'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PipelineSummaryWidget from '@/components/dashboard/PipelineSummaryWidget';
import RevenueSummaryWidget from '@/components/dashboard/RevenueSummaryWidget';
import AIInsightsWidget from '@/components/dashboard/AIInsightsWidget';
import TodaysTasksWidget from '@/components/dashboard/TodaysTasksWidget';
import MarketPulseWidget from '@/components/dashboard/MarketPulseWidget';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground font-display mb-2">
            Welcome back, Alex
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your freelance opportunities today.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Left Column - Pipeline & Revenue */}
          <div className="space-y-6">
            <PipelineSummaryWidget />
            <TodaysTasksWidget />
          </div>

          {/* Center Column - AI Insights */}
          <div className="space-y-6">
            <RevenueSummaryWidget />
            <AIInsightsWidget />
          </div>

          {/* Right Column - Market Pulse */}
          <div className="space-y-6">
            <MarketPulseWidget />
          </div>
        </div>

        {/* Stats Footer */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">Active Applications</p>
            <p className="text-2xl font-bold text-primary font-display mt-1">
              12
            </p>
          </div>
          <div className="bg-card p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">This Month</p>
            <p className="text-2xl font-bold text-foreground font-display mt-1">
              $8.5K
            </p>
          </div>
          <div className="bg-card p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">Response Rate</p>
            <p className="text-2xl font-bold text-success font-display mt-1">
              28%
            </p>
          </div>
          <div className="bg-card p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">Interviews</p>
            <p className="text-2xl font-bold text-accent font-display mt-1">
              5
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
