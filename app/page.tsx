'use client';

import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PipelineSummaryWidget from '@/components/dashboard/PipelineSummaryWidget';
import RevenueSummaryWidget from '@/components/dashboard/RevenueSummaryWidget';
import InsightsWidget from '@/components/dashboard/AIInsightsWidget';
import TodaysTasksWidget from '@/components/dashboard/TodaysTasksWidget';
import MarketPulseWidget from '@/components/dashboard/MarketPulseWidget';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="display-xl text-foreground mb-1">
            Welcome back, Alex
          </h1>
          <p className="text-muted-foreground body-md">
            Here&apos;s what&apos;s happening with your freelance opportunities today.
          </p>
        </div>

        {/* KPI Stats Row — dramatic numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          <Link href="/pipeline" className="card-clean card-clean-accent group">
            <p className="label-sm text-muted-foreground mb-3">Active Applications</p>
            <p className="kpi-value text-primary">12</p>
          </Link>
          <Link href="/earnings" className="card-clean card-clean-accent group" style={{ borderLeftColor: 'var(--success)' }}>
            <p className="label-sm text-muted-foreground mb-3">This Month</p>
            <p className="kpi-value text-foreground">$8.5K</p>
          </Link>
          <div className="card-clean card-clean-accent" style={{ borderLeftColor: 'var(--accent)' }}>
            <p className="label-sm text-muted-foreground mb-3">Response Rate</p>
            <p className="kpi-value text-success">28%</p>
          </div>
          <Link href="/interviews" className="card-clean card-clean-accent group" style={{ borderLeftColor: 'var(--warning)' }}>
            <p className="label-sm text-muted-foreground mb-3">Interviews</p>
            <p className="kpi-value text-accent">5</p>
          </Link>
        </div>

        {/* Dashboard Grid — increased gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            <PipelineSummaryWidget />
            <TodaysTasksWidget />
          </div>

          {/* Center Column */}
          <div className="space-y-8">
            <RevenueSummaryWidget />
            <InsightsWidget />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <MarketPulseWidget />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
