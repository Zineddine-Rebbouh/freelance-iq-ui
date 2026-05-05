'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';

interface AddOpportunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: OpportunityData) => void;
}

interface OpportunityData {
  company: string;
  jobTitle: string;
  url: string;
  budget: string;
  budgetType: 'fixed' | 'hourly' | 'retainer';
  deadline: string;
  jobType: 'full-time' | 'contract' | 'freelance' | 'part-time';
  platform: 'upwork' | 'linkedin' | 'fiverr' | 'direct' | 'other';
  description: string;
  quickSave: boolean;
}

export function AddOpportunityModal({ isOpen, onClose, onSubmit }: AddOpportunityModalProps) {
  const [formData, setFormData] = useState<OpportunityData>({
    company: '',
    jobTitle: '',
    url: '',
    budget: '',
    budgetType: 'fixed',
    deadline: '',
    jobType: 'freelance',
    platform: 'upwork',
    description: '',
    quickSave: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, type, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.company) newErrors.company = 'Company name required';
    if (!formData.jobTitle) newErrors.jobTitle = 'Job title required';
    if (!formData.budget || parseFloat(formData.budget) <= 0) newErrors.budget = 'Valid budget required';
    if (!formData.deadline) newErrors.deadline = 'Deadline required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit?.(formData);
    setFormData({
      company: '',
      jobTitle: '',
      url: '',
      budget: '',
      budgetType: 'fixed',
      deadline: '',
      jobType: 'freelance',
      platform: 'upwork',
      description: '',
      quickSave: true,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Opportunity" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Company */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Company</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g., TechCorp Inc"
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.company && <p className="mt-1 text-xs text-danger">{errors.company}</p>}
          </div>

          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Job Title</label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              placeholder="e.g., Senior React Developer"
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.jobTitle && <p className="mt-1 text-xs text-danger">{errors.jobTitle}</p>}
          </div>
        </div>

        {/* URL */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Job URL</label>
          <input
            type="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Budget */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Budget</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="5000"
              step="100"
              min="0"
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.budget && <p className="mt-1 text-xs text-danger">{errors.budget}</p>}
          </div>

          {/* Budget Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Type</label>
            <select
              name="budgetType"
              value={formData.budgetType}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="fixed">Fixed Price</option>
              <option value="hourly">Hourly</option>
              <option value="retainer">Retainer</option>
            </select>
          </div>
        </div>

        {/* Deadline */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Deadline</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.deadline && <p className="mt-1 text-xs text-danger">{errors.deadline}</p>}
          </div>

          {/* Job Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Job Type</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="freelance">Freelance</option>
              <option value="contract">Contract</option>
              <option value="part-time">Part-time</option>
              <option value="full-time">Full-time</option>
            </select>
          </div>
        </div>

        {/* Platform */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Platform</label>
          <select
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="upwork">Upwork</option>
            <option value="linkedin">LinkedIn</option>
            <option value="fiverr">Fiverr</option>
            <option value="direct">Direct Client</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Job description, requirements..."
            rows={4}
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Quick Save Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="quickSave"
            checked={formData.quickSave}
            onChange={handleChange}
            className="h-4 w-4 rounded border-border text-primary"
          />
          <span className="text-sm text-foreground">Quick save to Discovered stage</span>
        </label>
      </form>

      {/* Footer */}
      <div slot="footer" className="flex gap-3 justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>
          Add Opportunity
        </Button>
      </div>
    </Modal>
  );
}
