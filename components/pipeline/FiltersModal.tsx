'use client';

import React, { useState } from 'react';
import { X, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export function FiltersModal({ isOpen, onClose, onApply }: FiltersModalProps) {
  const [filters, setFilters] = useState({
    platforms: [] as string[],
    matchScore: [0, 100] as [number, number],
    jobType: [] as string[],
    budgetMin: '',
    experience: [] as string[],
    remote: false,
  });

  const platforms = ['Upwork', 'LinkedIn', 'Fiverr', 'Direct'];
  const jobTypes = ['Fixed Price', 'Hourly', 'Retainer', 'Equity'];
  const experiences = ['Entry Level', 'Intermediate', 'Expert'];

  const handlePlatformToggle = (platform: string) => {
    setFilters(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleJobTypeToggle = (type: string) => {
    setFilters(prev => ({
      ...prev,
      jobType: prev.jobType.includes(type)
        ? prev.jobType.filter(t => t !== type)
        : [...prev.jobType, type]
    }));
  };

  const handleExperienceToggle = (exp: string) => {
    setFilters(prev => ({
      ...prev,
      experience: prev.experience.includes(exp)
        ? prev.experience.filter(e => e !== exp)
        : [...prev.experience, exp]
    }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      platforms: [],
      matchScore: [0, 100],
      jobType: [],
      budgetMin: '',
      experience: [],
      remote: false,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Filter Opportunities</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Platforms */}
          <div>
            <label className="block text-sm font-medium mb-3">Platforms</label>
            <div className="space-y-2">
              {platforms.map(platform => (
                <label key={platform} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.platforms.includes(platform)}
                    onChange={() => handlePlatformToggle(platform)}
                    className="w-4 h-4 rounded border-border text-primary"
                  />
                  <span className="text-sm text-foreground">{platform}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Match Score */}
          <div>
            <label className="block text-sm font-medium mb-3">AI Match Score</label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.matchScore[0]}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                matchScore: [Number(e.target.value), prev.matchScore[1]]
              }))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
              <span>Minimum {filters.matchScore[0]}%</span>
              <span>Maximum {filters.matchScore[1]}%</span>
            </div>
          </div>

          {/* Job Type */}
          <div>
            <label className="block text-sm font-medium mb-3">Job Type</label>
            <div className="space-y-2">
              {jobTypes.map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.jobType.includes(type)}
                    onChange={() => handleJobTypeToggle(type)}
                    className="w-4 h-4 rounded border-border text-primary"
                  />
                  <span className="text-sm text-foreground">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium mb-3">Minimum Budget ($)</label>
            <input
              type="number"
              value={filters.budgetMin}
              onChange={(e) => setFilters(prev => ({ ...prev, budgetMin: e.target.value }))}
              placeholder="e.g., 500"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
            />
          </div>

          {/* Experience Level */}
          <div>
            <label className="block text-sm font-medium mb-3">Experience Level</label>
            <div className="space-y-2">
              {experiences.map(exp => (
                <label key={exp} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.experience.includes(exp)}
                    onChange={() => handleExperienceToggle(exp)}
                    className="w-4 h-4 rounded border-border text-primary"
                  />
                  <span className="text-sm text-foreground">{exp}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Remote */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.remote}
                onChange={(e) => setFilters(prev => ({ ...prev, remote: e.target.checked }))}
                className="w-4 h-4 rounded border-border text-primary"
              />
              <span className="text-sm font-medium">Remote opportunities only</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card border-t border-border p-4 flex gap-3">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1 bg-primary hover:bg-primary/90">
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}
