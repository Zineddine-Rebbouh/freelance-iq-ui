'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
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

const getMatchScoreBgColor = (score: number) => {
  if (score >= 80) return 'bg-success/10 border-success/30';
  if (score >= 50) return 'bg-warning/10 border-warning/30';
  return 'bg-danger/10 border-danger/30';
};

const getMatchScoreTextColor = (score: number) => {
  if (score >= 80) return 'text-success';
  if (score >= 50) return 'text-warning';
  return 'text-danger';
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
      className="group bg-card border border-border rounded-lg p-4 hover:shadow-md hover:border-primary/50 transition-all cursor-pointer space-y-3"
    >
      {/* Header with Company and Logo */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {opportunity.logo && (
            <img src={opportunity.logo} alt={opportunity.company} className="w-8 h-8 rounded mb-2" />
          )}
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{opportunity.company}</p>
          <p className="text-sm font-semibold text-foreground truncate mt-1">{opportunity.title}</p>
        </div>
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 font-semibold text-sm ${getMatchScoreBgColor(opportunity.matchScore)} ${getMatchScoreTextColor(opportunity.matchScore)}`}>
          {opportunity.matchScore}
        </div>
      </div>

      {/* Match Score Badge */}
      <div>
        <Badge variant="secondary" className={`text-xs font-medium ${opportunity.matchScore >= 80 ? 'bg-success/20 text-success border-success/30' : opportunity.matchScore >= 50 ? 'bg-warning/20 text-warning border-warning/30' : 'bg-danger/20 text-danger border-danger/30'}`}>
          {getMatchScoreLabel(opportunity.matchScore)}
        </Badge>
      </div>

      {/* Rate and Deadline Row */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <DollarSign className="w-4 h-4" />
          <span className="font-mono">{opportunity.rate}</span>
        </div>
        {opportunity.deadline && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-xs">{opportunity.deadline}</span>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1">
        {opportunity.skills.slice(0, 3).map((skill, i) => (
          <span key={i} className="text-xs px-2 py-1 bg-primary-light text-primary rounded-full font-medium">
            {skill}
          </span>
        ))}
        {opportunity.skills.length > 3 && (
          <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full font-medium">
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
