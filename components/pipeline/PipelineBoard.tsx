'use client';

import React, { useState } from 'react';
import { OpportunityCard, Opportunity } from './OpportunityCard';
import { OpportunityDetail } from './OpportunityDetail';
import { AddOpportunityModal } from '@/components/pipeline/AddOpportunityModal';
import { FiltersModal } from '@/components/pipeline/FiltersModal';
import { ColumnsModal } from '@/components/pipeline/ColumnsModal';
import { ConfirmationDialog } from '@/components/common/ConfirmationDialog';
import { Button } from '@/components/ui/button';
import { Plus, Settings2, Filter } from 'lucide-react';

const STAGES = ['Discovered', 'Saved', 'Applied', 'Screening', 'Interview', 'Offer', 'Closed'] as const;

interface PipelineBoardProps {
  opportunities: Opportunity[];
}

export function PipelineBoard({ opportunities: initialOpportunities }: PipelineBoardProps) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(initialOpportunities);
  const [showAddOpportunityModal, setShowAddOpportunityModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [showColumnsModal, setShowColumnsModal] = useState(false);
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteOppId, setDeleteOppId] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const getFilteredOpportunities = () => {
    let filtered = [...opportunities];
    if (activeFilters) {
      if (activeFilters.platforms?.length > 0) {
        // Mock: filter by company name containing platform
        filtered = filtered.filter(o =>
          activeFilters.platforms.some((p: string) => o.company.toLowerCase().includes(p.toLowerCase()))
        );
      }
      if (activeFilters.matchScore?.[0] > 0) {
        filtered = filtered.filter(o => o.matchScore >= activeFilters.matchScore[0]);
      }
    }
    return filtered;
  };

  const filteredOpportunities = getFilteredOpportunities();

  const getOpportunitiesByStage = (stage: typeof STAGES[number]) => {
    return filteredOpportunities.filter(opp => opp.stage === stage);
  };

  const handleAdvanceStage = (id: string) => {
    setOpportunities(prev =>
      prev.map(opp => {
        if (opp.id !== id) return opp;
        const currentIdx = STAGES.indexOf(opp.stage as typeof STAGES[number]);
        if (currentIdx < STAGES.length - 1) {
          const newStage = STAGES[currentIdx + 1];
          showToast(`Moved "${opp.title}" to ${newStage}`);
          return { ...opp, stage: newStage };
        }
        return opp;
      })
    );
  };

  const handleCardClick = (id: string) => {
    setSelectedOppId(id);
  };

  const handleAddOpportunity = (data: any) => {
    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      title: data.jobTitle,
      company: data.company,
      rate: data.budgetType === 'hourly' ? `$${data.budget}/hr` : `$${Number(data.budget).toLocaleString()} fixed`,
      rateType: data.budgetType === 'hourly' ? 'hourly' : 'fixed',
      matchScore: Math.floor(Math.random() * 30) + 60,
      deadline: data.deadline ? `${Math.ceil((new Date(data.deadline).getTime() - Date.now()) / 86400000)} days` : undefined,
      skills: ['React', 'TypeScript'],
      stage: data.quickSave ? 'Discovered' : 'Saved',
    };
    setOpportunities(prev => [newOpp, ...prev]);
    setShowAddOpportunityModal(false);
    showToast(`Added "${data.jobTitle}" to pipeline`);
  };

  const handleApplyFilters = (filters: any) => {
    setActiveFilters(filters);
    showToast('Filters applied');
  };

  const handleApplyColumns = (columns: any) => {
    showToast('Column visibility updated');
  };

  const handleDeleteOpportunity = () => {
    if (deleteOppId) {
      const opp = opportunities.find(o => o.id === deleteOppId);
      setOpportunities(prev => prev.filter(o => o.id !== deleteOppId));
      showToast(`Removed "${opp?.title}" from pipeline`);
    }
    setShowDeleteConfirm(false);
    setDeleteOppId(null);
  };

  const handleAddToStage = (stage: typeof STAGES[number]) => {
    setShowAddOpportunityModal(true);
  };

  const selectedOpp = selectedOppId ? opportunities.find(o => o.id === selectedOppId) : null;

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-foreground text-background px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
          {toast}
        </div>
      )}

      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="display-xl text-foreground">Pipeline</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filteredOpportunities.length} opportunities across {new Set(filteredOpportunities.map(o => o.stage)).size} stages
            {activeFilters && ' (filtered)'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowFiltersModal(true)}>
            <Filter className="w-4 h-4 mr-2" />
            Filter
            {activeFilters && <span className="ml-1.5 w-2 h-2 bg-primary rounded-full" />}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowColumnsModal(true)}>
            <Settings2 className="w-4 h-4 mr-2" />
            Columns
          </Button>
          <Button size="sm" onClick={() => setShowAddOpportunityModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Opportunity
          </Button>
        </div>
      </div>

      {/* Kanban Board — no gradient backgrounds */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 pb-6">
        {STAGES.map((stage) => {
          const stageOpportunities = getOpportunitiesByStage(stage);

          return (
            <div key={stage} className="space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground text-sm">{stage}</h3>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-muted text-muted-foreground text-xs font-medium">
                    {stageOpportunities.length}
                  </span>
                </div>
              </div>

              {/* Cards Container — clean, no gradient */}
              <div className="space-y-3 min-h-[200px] bg-muted/20 rounded-lg p-2.5">
                {stageOpportunities.length > 0 ? (
                  stageOpportunities.map((opp) => (
                    <OpportunityCard
                      key={opp.id}
                      opportunity={opp}
                      onAdvanceStage={handleAdvanceStage}
                      onClick={handleCardClick}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <p className="text-xs text-muted-foreground">No opportunities</p>
                  </div>
                )}
              </div>

              {/* Add Card Button */}
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground hover:text-foreground"
                onClick={() => handleAddToStage(stage)}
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
              <p className="label-sm text-muted-foreground">{stage}</p>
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

      {/* Opportunity Detail Drawer */}
      {selectedOpp && (
        <OpportunityDetail
          opportunity={{
            id: selectedOpp.id,
            title: selectedOpp.title,
            company: selectedOpp.company,
            platform: 'Upwork',
            matchScore: selectedOpp.matchScore,
            budget: selectedOpp.rate,
            type: selectedOpp.rateType === 'hourly' ? 'Hourly' : 'Fixed Price',
            level: 'Senior',
            description: `Exciting opportunity at ${selectedOpp.company} for a ${selectedOpp.title}. The role requires expertise in ${selectedOpp.skills.join(', ')}. This is a ${selectedOpp.rateType} engagement at ${selectedOpp.rate}.`,
            requirements: [
              '5+ years of relevant experience',
              `Proficiency in ${selectedOpp.skills.slice(0, 2).join(' and ')}`,
              'Strong communication skills',
              'Experience with agile methodologies',
            ],
            skills: selectedOpp.skills,
            postedAt: '3 days ago',
            deadline: selectedOpp.deadline,
            proposals: Math.floor(Math.random() * 20) + 5,
          }}
          onClose={() => setSelectedOppId(null)}
          onAction={(action) => {
            if (action === 'save') {
              handleAdvanceStage(selectedOpp.id);
              setSelectedOppId(null);
            } else if (action === 'tailor') {
              showToast('Opening AI Studio for CV tailoring...');
              setSelectedOppId(null);
            } else if (action === 'delete') {
              setDeleteOppId(selectedOpp.id);
              setShowDeleteConfirm(true);
              setSelectedOppId(null);
            } else {
              showToast(`Action: ${action}`);
            }
          }}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmationDialog
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteOppId(null); }}
        onConfirm={handleDeleteOpportunity}
        title="Remove Opportunity"
        message="Are you sure you want to remove this opportunity from your pipeline? This action cannot be undone."
        confirmText="Remove"
        cancelText="Keep"
        variant="danger"
      />
    </div>
  );
}
