'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface OpportunityDetailProps {
  opportunity: {
    id: string;
    title: string;
    company: string;
    platform: string;
    matchScore: number;
    budget: string;
    type: string;
    level: string;
    description: string;
    requirements: string[];
    skills: string[];
    postedAt: string;
    deadline?: string;
    proposals?: number;
  };
  onClose: () => void;
  onAction: (action: string) => void;
}

export function OpportunityDetail({ opportunity, onClose, onAction }: OpportunityDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'company'>('overview');

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-success bg-success/10';
    if (score >= 60) return 'text-warning bg-warning/10';
    return 'text-danger bg-danger/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card rounded-lg border border-border shadow-lg max-h-[90vh] w-full max-w-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="heading-lg">{opportunity.title}</h2>
              <Badge variant="secondary">{opportunity.platform}</Badge>
            </div>
            <p className="text-muted-foreground">{opportunity.company}</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Match Score Banner */}
        <div className="bg-primary/5 border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">AI Match Score</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold ${getMatchColor(opportunity.matchScore).split(' ')[0]}`}>
                  {opportunity.matchScore}%
                </span>
                <span className={`text-xs font-medium px-2 py-1 rounded ${getMatchColor(opportunity.matchScore)}`}>
                  {opportunity.matchScore >= 80 ? 'Excellent Fit' : opportunity.matchScore >= 60 ? 'Good Fit' : 'Partial Match'}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-1">Budget</p>
              <p className="text-2xl font-bold">{opportunity.budget}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border flex">
          {['overview', 'details', 'company'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={`flex-1 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {activeTab === 'overview' && (
            <>
              <div>
                <h3 className="heading-md mb-3">Job Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Type</p>
                    <p className="font-medium">{opportunity.type}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Level</p>
                    <p className="font-medium">{opportunity.level}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Posted</p>
                    <p className="font-medium">{opportunity.postedAt}</p>
                  </div>
                  {opportunity.deadline && (
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Deadline</p>
                      <p className="font-medium">{opportunity.deadline}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="heading-md mb-3">Description</h3>
                <p className="body-md text-muted-foreground whitespace-pre-line">{opportunity.description}</p>
              </div>

              <div>
                <h3 className="heading-md mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {opportunity.skills.map(skill => (
                    <Badge key={skill} className="bg-primary/10 text-primary">{skill}</Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'details' && (
            <>
              <div>
                <h3 className="heading-md mb-3">Requirements</h3>
                <ul className="space-y-2">
                  {opportunity.requirements.map((req, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="text-primary flex-shrink-0">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {opportunity.proposals && (
                <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
                  <p className="text-sm"><span className="font-medium">{opportunity.proposals}</span> proposals already submitted</p>
                </div>
              )}
            </>
          )}

          {activeTab === 'company' && (
            <>
              <div>
                <h3 className="heading-md mb-3">{opportunity.company}</h3>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Company information and rating would appear here. In a full implementation, this would pull from Crunchbase, LinkedIn, and Glassdoor data.
                  </p>
                  <Button variant="outline" className="w-full">
                    View Company Profile
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="border-t border-border p-6 bg-muted/30 sticky bottom-0">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onAction('save')}
            >
              Save for Later
            </Button>
            <Button
              className="flex-1"
              onClick={() => onAction('tailor')}
            >
              Tailor CV & Apply
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onAction('share')}
              title="Share"
            >
              📤
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
