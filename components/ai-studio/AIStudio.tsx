'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Zap, Copy } from 'lucide-react';
import { CVEditor } from './CVEditor';
import { ProposalTemplates } from './ProposalTemplates';
import { CoverLetterTemplates } from './CoverLetterTemplates';

interface AIStudioProps {
  masterId?: string;
}

export function AIStudio({ masterId }: AIStudioProps) {
  const [activeTab, setActiveTab] = useState('cv-editor');
  const [masterCV, setMasterCV] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    phone: '+1 (555) 123-4567',
    summary: 'Full-stack JavaScript developer with 6+ years of experience building scalable web applications...',
    experience: [
      {
        title: 'Senior Developer',
        company: 'TechCorp',
        duration: '2021 - Present',
        description: 'Led development of microservices architecture, mentored junior developers',
      },
    ],
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    education: [
      {
        school: 'University of Technology',
        degree: 'B.S. Computer Science',
        year: '2016',
      },
    ],
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pro Studio</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tailor your CV, generate proposals, and create cover letters with automated assistance
        </p>
      </div>

      {/* Master CV Status */}
      <div className="bg-primary-light border border-primary/20 rounded-lg p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-success" />
          <div>
            <p className="font-medium text-foreground text-sm">Master CV Ready</p>
            <p className="text-xs text-muted-foreground">Last updated 2 days ago</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
          <Copy className="w-4 h-4 mr-2" />
          Edit Master
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="border-b border-border">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3 gap-2 bg-transparent">
          <TabsTrigger value="cv-editor" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">CV Tailor</span>
          </TabsTrigger>
          <TabsTrigger value="proposal" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">Proposal</span>
          </TabsTrigger>
          <TabsTrigger value="cover-letter" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">Cover Letter</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cv-editor" className="mt-6">
          <CVEditor masterCV={masterCV} />
        </TabsContent>

        <TabsContent value="proposal" className="mt-6">
          <ProposalTemplates onSelectTemplate={(template) => console.log('[v0] Selected template:', template)} />
        </TabsContent>

        <TabsContent value="cover-letter" className="mt-6">
          <CoverLetterTemplates onSelectTemplate={(template) => console.log('[v0] Selected template:', template)} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
