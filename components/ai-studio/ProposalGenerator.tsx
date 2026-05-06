'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Copy, Download } from 'lucide-react';

interface CVData {
  name: string;
  email: string;
  phone: string;
  summary: string;
  experience: Array<{ title: string; company: string; duration: string; description: string }>;
  skills: string[];
  education: Array<{ school: string; degree: string; year: string }>;
}

interface ProposalGeneratorProps {
  masterCV: CVData;
}

export function ProposalGenerator({ masterCV }: ProposalGeneratorProps) {
  const [clientName, setClientName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [generatedProposal, setGeneratedProposal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateProposal = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedProposal(`Dear ${clientName || 'Hiring Manager'},

Thank you for considering me for this project. I'm excited about the opportunity to contribute my expertise to your team.

With ${masterCV.experience.length}+ years of experience in full-stack development, I've successfully delivered similar projects leveraging my skills in ${masterCV.skills.slice(0, 3).join(', ')} and more.

My approach:
• Understand your project requirements in detail
• Deliver high-quality code with thorough documentation
• Provide regular updates and be responsive to feedback
• Ensure timely delivery and ongoing support

I'm confident I can deliver excellent results for your project. I'm available to start immediately and happy to discuss your requirements in more detail.

Best regards,
${masterCV.name}`);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left Panel: Proposal Details */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Client Name</label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="e.g., Acme Corp"
            className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Project Details</label>
          <textarea
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Describe the project scope, requirements, timeline, and any specific deliverables..."
            className="w-full min-h-[250px] p-4 border border-border rounded-lg bg-card text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <Button
          onClick={handleGenerateProposal}
          disabled={!clientName || !projectDescription || isGenerating}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Zap className="w-4 h-4 mr-2" />
          {isGenerating ? 'Generating...' : 'Generate Professional Proposal'}
        </Button>

        <Card className="bg-primary-light border border-primary/20 p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Smart Features</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✓ Tone matching based on client analysis</li>
            <li>✓ Personalized with your experience</li>
            <li>✓ Professional and persuasive language</li>
          </ul>
        </Card>
      </div>

      {/* Right Panel: Generated Proposal */}
      <div className="space-y-4">
        {generatedProposal ? (
          <Card className="bg-white border border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Generated Proposal</h3>
              <Badge variant="secondary" className="text-xs bg-success/20 text-success border-success/30">
                Smart Generated
              </Badge>
            </div>

            <div className="prose prose-sm max-w-none">
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{generatedProposal}</p>
            </div>

            <div className="border-t border-border pt-4 flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <Zap className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="bg-muted/50 border border-border p-12 flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">Enter client details and project info to generate a proposal</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
