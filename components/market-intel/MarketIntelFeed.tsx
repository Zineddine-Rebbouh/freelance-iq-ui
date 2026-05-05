'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, Star, Bookmark, Zap } from 'lucide-react';

const trendingSkills = [
  { skill: 'Rust', demand: 92, delta: 34, marketSignal: 'emerging' },
  { skill: 'WebAssembly', demand: 87, delta: 28, marketSignal: 'emerging' },
  { skill: 'Go', demand: 85, delta: 22, marketSignal: 'growing' },
  { skill: 'Python', demand: 92, delta: -5, marketSignal: 'stable' },
  { skill: 'TypeScript', demand: 94, delta: 8, marketSignal: 'stable' },
  { skill: 'Kubernetes', demand: 88, delta: 15, marketSignal: 'growing' },
];

const rateBenchmarks = [
  { role: 'Senior Full Stack Developer', min: 85, max: 135, average: 110, region: 'US Remote' },
  { role: 'React Developer', min: 70, max: 120, average: 95, region: 'US Remote' },
  { role: 'DevOps Engineer', min: 95, max: 150, average: 125, region: 'US Remote' },
];

const marketSignals = [
  {
    id: '1',
    title: 'AI Integration Driving Demand for Full Stack Developers',
    description: 'Companies are rapidly hiring for AI-ready full stack roles, particularly those with Python and JavaScript expertise.',
    source: 'LinkedIn Jobs Data',
    impact: 'high',
    date: '2025-06-15',
  },
  {
    id: '2',
    title: 'Remote Work Stabilizing Post-2024',
    description: 'Only 15% of new tech roles require office presence, up from 8% in 2024. Remote roles command 8-12% premium.',
    source: 'Glassdoor',
    impact: 'medium',
    date: '2025-06-14',
  },
  {
    id: '3',
    title: 'Platform Algorithm Updates - Upwork & LinkedIn',
    description: 'Upwork increased focus on specialization tags. LinkedIn adjusted freelance visibility weighting.',
    source: 'Platform Updates',
    impact: 'low',
    date: '2025-06-12',
  },
];

const skillRoadmap = [
  { skill: 'Next.js Advanced Patterns', months: 2, roiMultiplier: 3.2, demand: 'very high' },
  { skill: 'API Design & GraphQL', months: 3, roiMultiplier: 2.8, demand: 'high' },
  { skill: 'Cloud Architecture (AWS/GCP)', months: 4, roiMultiplier: 2.5, demand: 'high' },
];

export function MarketIntelFeed() {
  const [activeTab, setActiveTab] = useState('trending');
  const [savedInsights, setSavedInsights] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSavedInsights((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Market Intel</h1>
        <p className="text-sm text-muted-foreground mt-1">Real-time market insights, skill trends, and rate benchmarks</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-transparent border-b border-border rounded-none">
          <TabsTrigger value="trending">Trending Skills</TabsTrigger>
          <TabsTrigger value="benchmarks">Rate Benchmarks</TabsTrigger>
          <TabsTrigger value="signals">Market Signals</TabsTrigger>
          <TabsTrigger value="roadmap">Skill Roadmap</TabsTrigger>
        </TabsList>

        {/* Trending Skills Tab */}
        <TabsContent value="trending" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Trending in Your Market</h3>
            <div className="space-y-4">
              {trendingSkills.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-semibold text-foreground">{item.skill}</p>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          item.marketSignal === 'emerging'
                            ? 'bg-accent/20 text-accent border-accent/30'
                            : item.marketSignal === 'growing'
                            ? 'bg-primary/20 text-primary border-primary/30'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {item.marketSignal}
                      </Badge>
                    </div>

                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${item.demand}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{item.demand}% demand index</p>
                  </div>

                  <div className="ml-4 text-right flex-shrink-0">
                    <div className={`flex items-center gap-1 font-semibold ${item.delta > 0 ? 'text-success' : 'text-danger'}`}>
                      {item.delta > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {Math.abs(item.delta)}%
                    </div>
                    <p className="text-xs text-muted-foreground">YoY change</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Rate Benchmarks Tab */}
        <TabsContent value="benchmarks" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Hourly Rate Benchmarks</h3>
            <div className="space-y-4">
              {rateBenchmarks.map((item, idx) => (
                <div key={idx} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{item.role}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.region}</p>
                    </div>
                    <p className="text-xl font-bold text-primary">${item.average}/hr</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div>
                      <p className="font-medium">Min: ${item.min}/hr</p>
                    </div>
                    <div className="flex-1 h-2 bg-gradient-to-r from-danger to-success rounded-full" />
                    <div>
                      <p className="font-medium">Max: ${item.max}/hr</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Market Signals Tab */}
        <TabsContent value="signals" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Market Signals</h3>
            <div className="space-y-4">
              {marketSignals.map((signal) => (
                <div
                  key={signal.id}
                  className={`p-4 border-l-4 rounded-lg ${
                    signal.impact === 'high'
                      ? 'border-l-danger bg-danger/5'
                      : signal.impact === 'medium'
                      ? 'border-l-warning bg-warning/5'
                      : 'border-l-muted bg-muted/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground text-sm">{signal.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{signal.source}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleSave(signal.id)}
                      className="flex-shrink-0"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${savedInsights.includes(signal.id) ? 'fill-current' : ''}`}
                      />
                    </Button>
                  </div>

                  <p className="text-sm text-foreground mt-3 mb-3">{signal.description}</p>

                  <div className="flex items-center justify-between">
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        signal.impact === 'high'
                          ? 'bg-danger/20 text-danger border-danger/30'
                          : signal.impact === 'medium'
                          ? 'bg-warning/20 text-warning border-warning/30'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {signal.impact} impact
                    </Badge>
                    <p className="text-xs text-muted-foreground">{signal.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Skill Roadmap Tab */}
        <TabsContent value="roadmap" className="mt-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">90-Day Skill Investment Roadmap</h3>
              <Button size="sm" variant="outline">
                <Zap className="w-4 h-4 mr-2" />
                Personalize
              </Button>
            </div>

            <div className="space-y-4">
              {skillRoadmap.map((item, idx) => (
                <div key={idx} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{item.skill}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.months} months • Very high demand
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-success">{item.roiMultiplier}x</p>
                      <p className="text-xs text-muted-foreground">potential ROI</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-muted to-muted/50 p-3 rounded text-sm text-foreground mb-3">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                      Expected Impact
                    </p>
                    <p>
                      Learning {item.skill} could increase your match score on 15-20 current open roles and raise your
                      hourly rate by $15-25.
                    </p>
                  </div>

                  <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                    Add to Learning Plan
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
