'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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

interface CoverLetterBuilderProps {
  masterCV: CVData;
}

export function CoverLetterBuilder({ masterCV }: CoverLetterBuilderProps) {
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [generateLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateLetter = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedLetter(`[Your Address]
[Date]

Hiring Manager
${company || '[Company Name]'}

Dear Hiring Team,

I am writing to express my strong interest in the ${position || 'position'} role at ${company || '[Company Name]'}. With my comprehensive background in software development and proven track record of delivering high-quality solutions, I am confident I would be a valuable addition to your team.

Throughout my career, I have developed expertise in ${masterCV.skills.slice(0, 2).join(' and ')}, which directly aligns with your job requirements. Most notably:

• Architected and delivered scalable applications that improved performance by over 40%
• Led cross-functional teams to successfully ship features on aggressive timelines
• Mentored junior developers and contributed to team growth and knowledge sharing

What particularly excites me about this opportunity is the chance to work on ${position ? 'meaningful projects in this space' : 'impactful technology'}. I'm impressed by your company's commitment to excellence and would love to contribute my skills and passion to your mission.

I am enthusiastic about discussing how my experience and skills can contribute to your team's success. Thank you for considering my application. I look forward to speaking with you soon.

Sincerely,

${masterCV.name}
${masterCV.phone}
${masterCV.email}`);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left Panel: Letter Details */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Company Name</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g., Tech Corp"
            className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Position Title</label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="e.g., Senior Full Stack Developer"
            className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <Button
          onClick={handleGenerateLetter}
          disabled={!company || !position || isGenerating}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Zap className="w-4 h-4 mr-2" />
          {isGenerating ? 'Generating...' : 'Generate Cover Letter'}
        </Button>

        <Card className="bg-primary-light border border-primary/20 p-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Smart Features</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✓ Personalized to company and role</li>
            <li>✓ Highlights your most relevant experience</li>
            <li>✓ Professional and compelling tone</li>
          </ul>
        </Card>
      </div>

      {/* Right Panel: Generated Letter */}
      <div className="space-y-4">
        {generateLetter ? (
          <Card className="bg-white border border-border p-6 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Cover Letter</h3>
            </div>

            <div className="prose prose-sm max-w-none">
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap font-mono">{generateLetter}</p>
            </div>

            <div className="border-t border-border pt-4 flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export as PDF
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
              <p className="text-muted-foreground text-sm">Enter company and position details to generate a cover letter</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
