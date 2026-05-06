'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Clock, DollarSign } from 'lucide-react';

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  logo?: string;
  rate: string;
  rateType: 'hourly' | 'fixed' | 'salary';
  matchScore: number; // 0-100
  deadline?: string;
  skills: string[];
  stage: 'Discovered' | 'Saved' | 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Closed';
}

interface OpportunityCardProps {
  opportunity: Opportunity;
  onAdvanceStage?: (id: string) => void;
  onClick?: (id: string) => void;
}

const getMatchScoreStyle = (score: number) => {
  if (score >= 80) return 'bg-success/10 text-success border-success/20';
  if (score >= 50) return 'bg-warning/10 text-warning border-warning/20';
  return 'bg-danger/10 text-danger border-danger/20';
};

const getMatchScoreLabel = (score: number) => {
  if (score >= 80) return 'High Fit';
  if (score >= 50) return 'Medium Fit';
  return 'Low Priority';
};

export function OpportunityCard({ opportunity, onAdvanceStage, onClick }: OpportunityCardProps) {
  const stageIndex = ['Discovered', 'Saved', 'Applied', 'Screening', 'Interview', 'Offer', 'Closed'].indexOf(opportunity.stage);
  const remainingStages = 7 - stageIndex - 1;

  return (
    <div
      onClick={() => onClick?.(opportunity.id)}
      className="kanban-card space-y-3"
    >
      {/* Header with Company */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {opportunity.logo && (
            <img src={opportunity.logo} alt={opportunity.company} className="w-8 h-8 rounded-md mb-2" />
          )}
          <p className="label-sm text-muted-foreground">{opportunity.company}</p>
          <p className="text-sm font-semibold text-foreground truncate mt-1">{opportunity.title}</p>
        </div>
        {/* Match score as small pill, not big circle */}
        <span className={`match-pill border ${getMatchScoreStyle(opportunity.matchScore)}`}>
          {opportunity.matchScore}%
        </span>
      </div>

      {/* Match Score Label Badge */}
      <div>
        <span className={`match-pill border ${getMatchScoreStyle(opportunity.matchScore)}`}>
          {getMatchScoreLabel(opportunity.matchScore)}
        </span>
      </div>

      {/* Rate and Deadline Row */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <DollarSign className="w-4 h-4" />
          <span className="font-mono text-xs">{opportunity.rate}</span>
        </div>
        {opportunity.deadline && (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">{opportunity.deadline}</span>
          </div>
        )}
      </div>

      {/* Skills — no rounded-full */}
      <div className="flex flex-wrap gap-1">
        {opportunity.skills.slice(0, 3).map((skill, i) => (
          <span key={i} className="skill-tag">
            {skill}
          </span>
        ))}
        {opportunity.skills.length > 3 && (
          <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-md font-medium">
            +{opportunity.skills.length - 3}
          </span>
        )}
      </div>

      {/* Action Button */}
      {remainingStages > 0 && (
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            onAdvanceStage?.(opportunity.id);
          }}
          className="w-full group/btn"
        >
          Next Step
          <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      )}
      {opportunity.stage === 'Closed' && (
        <div className="text-center text-xs font-medium text-success">Completed</div>
      )}
    </div>
  );
}
