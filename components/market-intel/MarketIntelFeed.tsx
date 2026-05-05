'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, Star, Bookmark, Zap, AlertCircle, BookOpen, BarChart3, Target } from 'lucide-react';

const TRENDING_SKILLS = [
  { skill: 'TypeScript', demand: 92, trend: 'up', increase: 12, weeklyJobs: 2450 },
  { skill: 'React', demand: 88, trend: 'up', increase: 8, weeklyJobs: 2100 },
  { skill: 'Python', demand: 86, trend: 'up', increase: 15, weeklyJobs: 1950 },
  { skill: 'Next.js', demand: 84, trend: 'up', increase: 18, weeklyJobs: 1680 },
  { skill: 'AWS', demand: 82, trend: 'up', increase: 10, weeklyJobs: 1520 },
  { skill: 'AI/ML', demand: 80, trend: 'up', increase: 25, weeklyJobs: 1340 },
  { skill: 'Kubernetes', demand: 78, trend: 'up', increase: 14, weeklyJobs: 1200 },
  { skill: 'GraphQL', demand: 75, trend: 'down', increase: -3, weeklyJobs: 980 },
  { skill: 'Vue.js', demand: 72, trend: 'down', increase: -5, weeklyJobs: 850 },
  { skill: 'Angular', demand: 68, trend: 'down', increase: -8, weeklyJobs: 720 },
];

const RATE_BENCHMARKS = [
  { skill: 'Junior Developer', hourly: '$25-35', project: '$2,500-5,000', experience: '0-2 years' },
  { skill: 'Mid-level Developer', hourly: '$50-75', project: '$10,000-25,000', experience: '2-5 years' },
  { skill: 'Senior Developer', hourly: '$100-150', project: '$30,000-75,000', experience: '5+ years' },
  { skill: 'Full-stack Specialist', hourly: '$75-125', project: '$15,000-50,000', experience: 'All levels' },
  { skill: 'AI/ML Specialist', hourly: '$120-200', project: '$40,000-150,000', experience: '3+ years' },
  { skill: 'DevOps Engineer', hourly: '$80-130', project: '$20,000-60,000', experience: '3+ years' },
  { skill: 'Designer', hourly: '$40-80', project: '$5,000-20,000', experience: '2+ years' },
  { skill: 'Product Manager', hourly: '$90-150', project: '$25,000-75,000', experience: '5+ years' },
];

const PLATFORM_STATUS = [
  {
    platform: 'Upwork',
    status: 'Algorithm Update',
    date: 'May 3, 2025',
    description: 'New proposal matching algorithm increases visibility for top-rated freelancers by 35%',
    impact: 'positive',
    action: 'Maintain 4.9+ rating'
  },
  {
    platform: 'LinkedIn',
    status: 'Feature Launch',
    date: 'May 1, 2025',
    description: 'LinkedIn Services officially launches in North America. Direct client bookings coming soon.',
    impact: 'positive',
    action: 'Optimize service profile'
  },
  {
    platform: 'Fiverr',
    status: 'Fee Increase',
    date: 'April 28, 2025',
    description: 'Platform fee increased from 20% to 25% for new sellers. Experienced sellers exempt.',
    impact: 'negative',
    action: 'Lock in rates early'
  },
];

const SKILL_ROADMAP = [
  {
    week: 'Week 1-2',
    skill: 'AI Fundamentals',
    platform: 'Coursera',
    estimatedHours: 15,
    roiMonths: 3,
    marketGap: 'High',
    priority: 'Critical',
  },
  {
    week: 'Week 3-4',
    skill: 'Prompt Engineering',
    platform: 'DeepLearning.AI',
    estimatedHours: 10,
    roiMonths: 2,
    marketGap: 'Critical',
    priority: 'Critical',
  },
  {
    week: 'Week 5-6',
    skill: 'Advanced TypeScript',
    platform: 'TypeScript Handbook',
    estimatedHours: 20,
    roiMonths: 1,
    marketGap: 'Medium',
    priority: 'High',
  },
  {
    week: 'Week 7-8',
    skill: 'System Design',
    platform: 'Grokking Interview',
    estimatedHours: 25,
    roiMonths: 4,
    marketGap: 'High',
    priority: 'High',
  },
  {
    week: 'Week 9-12',
    skill: 'Advanced AWS',
    platform: 'A Cloud Guru',
    estimatedHours: 30,
    roiMonths: 3,
    marketGap: 'Medium',
    priority: 'Medium',
  },
];

export function MarketIntelFeed() {
  const [savedSkills, setSavedSkills] = useState<string[]>([]);

  const handleSaveSkill = (skill: string) => {
    setSavedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Market Intelligence</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time market trends, rate benchmarks, and skill development roadmap
        </p>
      </div>

      <Tabs defaultValue="trending" className="border-b border-border">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 gap-2 bg-transparent">
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="rates">Rates</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
        </TabsList>

        {/* Trending Skills Tab */}
        <TabsContent value="trending" className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {TRENDING_SKILLS.map((item, idx) => (
              <Card key={idx} className="p-4 border border-border hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex flex-col">
                      <h3 className="font-semibold text-foreground">{item.skill}</h3>
                      <p className="text-xs text-muted-foreground">{item.weeklyJobs.toLocaleString()} jobs/week</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSaveSkill(item.skill)}
                    className={`p-2 rounded transition-colors ${
                      savedSkills.includes(item.skill)
                        ? 'text-accent'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Star className="w-4 h-4" fill={savedSkills.includes(item.skill) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Demand Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground">Demand</span>
                    <span className="text-xs font-semibold text-primary">{item.demand}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${item.demand}%` }}
                    />
                  </div>
                </div>

                {/* Trend */}
                <div className="flex items-center gap-2">
                  {item.trend === 'up' ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-xs font-medium text-success">+{item.increase}% this week</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-warning" />
                      <span className="text-xs font-medium text-warning">{item.increase}% this week</span>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Rate Benchmarks Tab */}
        <TabsContent value="rates" className="mt-6">
          <Card className="border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-semibold text-foreground text-sm">Skill/Role</th>
                    <th className="text-left p-4 font-semibold text-foreground text-sm">Hourly Rate</th>
                    <th className="text-left p-4 font-semibold text-foreground text-sm">Project Rate</th>
                    <th className="text-left p-4 font-semibold text-foreground text-sm">Experience</th>
                  </tr>
                </thead>
                <tbody>
                  {RATE_BENCHMARKS.map((item, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-medium text-foreground text-sm">{item.skill}</td>
                      <td className="p-4 text-foreground text-sm">{item.hourly}</td>
                      <td className="p-4 text-foreground text-sm">{item.project}</td>
                      <td className="p-4 text-muted-foreground text-sm">{item.experience}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Platform Alerts Tab */}
        <TabsContent value="alerts" className="mt-6 space-y-4">
          {PLATFORM_STATUS.map((alert, idx) => (
            <Card key={idx} className="p-4 border border-border">
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg flex-shrink-0 ${
                  alert.impact === 'positive' ? 'bg-success/10' : 'bg-warning/10'
                }`}>
                  {alert.impact === 'positive' ? (
                    <Zap className="w-5 h-5 text-success" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-warning" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{alert.platform}</h3>
                    <Badge variant="outline" className="text-xs">{alert.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{alert.date}</p>
                  <p className="text-sm text-foreground mb-3">{alert.description}</p>
                  <Button size="sm" variant="outline">
                    {alert.action}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* 90-Day Roadmap Tab */}
        <TabsContent value="roadmap" className="mt-6">
          <div className="space-y-4">
            {SKILL_ROADMAP.map((item, idx) => (
              <Card key={idx} className="p-4 border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{item.skill}</h3>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          item.priority === 'Critical'
                            ? 'border-danger text-danger'
                            : 'border-primary text-primary'
                        }`}
                      >
                        {item.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.week}</p>
                  </div>
                  <Badge variant="secondary">{item.estimatedHours}h</Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">Platform</p>
                    <p className="font-medium text-foreground">{item.platform}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Market Gap</p>
                    <p className={`font-medium ${item.marketGap === 'Critical' ? 'text-danger' : 'text-warning'}`}>
                      {item.marketGap}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">ROI Timeline</p>
                    <p className="font-medium text-foreground">{item.roiMonths} months</p>
                  </div>
                </div>

                <div className="mt-3">
                  <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                    Start Learning
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-6 p-4 bg-primary/5 border border-primary/20">
            <h4 className="font-semibold text-foreground mb-2">Smart Recommendation</h4>
            <p className="text-sm text-foreground mb-3">
              Based on market analysis: Prioritize AI/ML fundamentals this month. Market demand is exploding (+25% weekly), and you&apos;ll see ROI within 2-3 months. This combination of high demand and quick ROI makes it your best investment.
            </p>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <BookOpen className="w-4 h-4 mr-2" />
              View Learning Plan
            </Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
