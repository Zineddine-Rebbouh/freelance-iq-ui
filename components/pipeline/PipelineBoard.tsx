'use client';

import React, { useState } from 'react';
import { OpportunityCard, Opportunity } from './OpportunityCard';
import { AddOpportunityModal } from '@/components/pipeline/AddOpportunityModal';
import { FiltersModal } from '@/components/pipeline/FiltersModal';
import { ColumnsModal } from '@/components/pipeline/ColumnsModal';
import { Button } from '@/components/ui/button';
import { Plus, Settings2, Filter } from 'lucide-react';

const STAGES = ['Discovered', 'Saved', 'Applied', 'Screening', 'Interview', 'Offer', 'Closed'] as const;

interface PipelineBoardProps {
  opportunities: Opportunity[];
  onAdvanceStage?: (id: string) => void;
  onCardClick?: (id: string) => void;
}

export function PipelineBoard({ opportunities, onAdvanceStage, onCardClick }: PipelineBoardProps) {
  const [selectedStage, setSelectedStage] = useState<typeof STAGES[number] | null>(null);
  const [showAddOpportunityModal, setShowAddOpportunityModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [showColumnsModal, setShowColumnsModal] = useState(false);

  const getOpportunitiesByStage = (stage: typeof STAGES[number]) => {
    return opportunities.filter(opp => opp.stage === stage);
  };

  const handleAddOpportunity = (data: any) => {
    console.log('[v0] New opportunity:', data);
    setShowAddOpportunityModal(false);
  };

  const handleApplyFilters = (filters: any) => {
    console.log('[v0] Filters applied:', filters);
  };

  const handleApplyColumns = (columns: any) => {
    console.log('[v0] Columns applied:', columns);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pipeline</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {opportunities.length} opportunities across {new Set(opportunities.map(o => o.stage)).size} stages
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowFiltersModal(true)}>
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowColumnsModal(true)}>
            <Settings2 className="w-4 h-4 mr-2" />
            Columns
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => setShowAddOpportunityModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Opportunity
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 pb-6">
        {STAGES.map((stage) => {
          const stageOpportunities = getOpportunitiesByStage(stage);
          const stageIndex = STAGES.indexOf(stage);
          
          return (
            <div key={stage} className="space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground text-sm">{stage}</h3>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs font-medium">
                    {stageOpportunities.length}
                  </span>
                </div>
                <div className="w-1 h-1 rounded-full bg-muted-foreground/50" />
              </div>

              {/* Cards Container */}
              <div className="space-y-3 min-h-[300px] bg-gradient-to-b from-muted/30 to-transparent rounded-lg p-3">
                {stageOpportunities.length > 0 ? (
                  stageOpportunities.map((opp) => (
                    <OpportunityCard
                      key={opp.id}
                      opportunity={opp}
                      onAdvanceStage={onAdvanceStage}
                      onClick={onCardClick}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-sm text-muted-foreground">No opportunities</p>
                  </div>
                )}
              </div>

              {/* Add Card Button */}
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
          );
        })}
      </div>

      {/* Stage Statistics Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 pt-6 border-t border-border">
        {STAGES.map((stage) => {
          const stageOpps = getOpportunitiesByStage(stage);
          const totalValue = stageOpps.reduce((sum, opp) => {
            const numValue = parseInt(opp.rate.replace(/[^0-9]/g, '')) || 0;
            return sum + numValue;
          }, 0);

          return (
            <div key={stage} className="text-center py-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stage}</p>
              <p className="text-lg font-semibold text-foreground mt-1">${(totalValue / 1000).toFixed(1)}k</p>
              <p className="text-xs text-muted-foreground">{stageOpps.length} opp</p>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <AddOpportunityModal isOpen={showAddOpportunityModal} onClose={() => setShowAddOpportunityModal(false)} onSubmit={handleAddOpportunity} />
      <FiltersModal isOpen={showFiltersModal} onClose={() => setShowFiltersModal(false)} onApply={handleApplyFilters} />
      <ColumnsModal isOpen={showColumnsModal} onClose={() => setShowColumnsModal(false)} onApply={handleApplyColumns} />
    </div>
  );
}
