'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PipelineFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  searchQuery: string;
  platforms: string[];
  matchScore: number;
  budgetMin: number;
  type: string[];
  sortBy: 'matchScore' | 'recent' | 'budget' | 'deadline';
}

export function PipelineFilters({ onFilterChange }: PipelineFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    platforms: [],
    matchScore: 0,
    budgetMin: 0,
    type: [],
    sortBy: 'matchScore',
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterUpdate = (newFilters: Partial<FilterState>) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onFilterChange(updated);
  };

  const clearFilters = () => {
    const cleared = {
      searchQuery: '',
      platforms: [],
      matchScore: 0,
      budgetMin: 0,
      type: [],
      sortBy: 'matchScore' as const,
    };
    setFilters(cleared);
    onFilterChange(cleared);
  };

  const activeFilterCount = [
    filters.searchQuery ? 1 : 0,
    filters.platforms.length,
    filters.matchScore > 0 ? 1 : 0,
    filters.budgetMin > 0 ? 1 : 0,
    filters.type.length,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search opportunities by title, company..."
            value={filters.searchQuery}
            onChange={(e) => handleFilterUpdate({ searchQuery: e.target.value })}
            className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary pl-10"
          />
          <span className="absolute left-3 top-2.5 text-muted-foreground">🔍</span>
        </div>
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative"
        >
          Filters
          {activeFilterCount > 0 && (
            <Badge className="ml-2 bg-primary text-xs">{activeFilterCount}</Badge>
          )}
        </Button>
      </div>

      {/* Filter Panel */}
      {isExpanded && (
        <div className="border border-border rounded-lg p-4 space-y-4 bg-muted/30">
          {/* Platforms */}
          <div>
            <label className="text-sm font-medium mb-2 block">Platforms</label>
            <div className="flex flex-wrap gap-2">
              {['Upwork', 'LinkedIn', 'Fiverr', 'Direct'].map(platform => (
                <Button
                  key={platform}
                  size="sm"
                  variant={filters.platforms.includes(platform) ? 'default' : 'outline'}
                  onClick={() => {
                    const newPlatforms = filters.platforms.includes(platform)
                      ? filters.platforms.filter(p => p !== platform)
                      : [...filters.platforms, platform];
                    handleFilterUpdate({ platforms: newPlatforms });
                  }}
                >
                  {platform}
                </Button>
              ))}
            </div>
          </div>

          {/* Match Score */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Minimum Match Score: {filters.matchScore}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={filters.matchScore}
              onChange={(e) => handleFilterUpdate({ matchScore: Number(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Job Type */}
          <div>
            <label className="text-sm font-medium mb-2 block">Job Type</label>
            <div className="flex flex-wrap gap-2">
              {['Fixed Price', 'Hourly', 'Retainer', 'Equity'].map(type => (
                <Button
                  key={type}
                  size="sm"
                  variant={filters.type.includes(type) ? 'default' : 'outline'}
                  onClick={() => {
                    const newTypes = filters.type.includes(type)
                      ? filters.type.filter(t => t !== type)
                      : [...filters.type, type];
                    handleFilterUpdate({ type: newTypes });
                  }}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          {/* Budget Min */}
          <div>
            <label className="text-sm font-medium mb-2 block">Minimum Budget: ${filters.budgetMin}</label>
            <input
              type="range"
              min="0"
              max="10000"
              step="500"
              value={filters.budgetMin}
              onChange={(e) => handleFilterUpdate({ budgetMin: Number(e.target.value) })}
              className="w-full"
            />
          </div>

          {/* Sort By */}
          <div>
            <label className="text-sm font-medium mb-2 block">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterUpdate({ sortBy: e.target.value as FilterState['sortBy'] })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="matchScore">Best Match</option>
              <option value="recent">Most Recent</option>
              <option value="budget">Highest Budget</option>
              <option value="deadline">Earliest Deadline</option>
            </select>
          </div>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <Button
              variant="outline"
              className="w-full"
              onClick={clearFilters}
            >
              Clear All Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
