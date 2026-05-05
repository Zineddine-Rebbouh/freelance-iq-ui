'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Download, RefreshCw, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface CVData {
  name: string;
  email: string;
  phone: string;
  summary: string;
  experience: Array<{ title: string; company: string; duration: string; description: string }>;
  skills: string[];
  education: Array<{ school: string; degree: string; year: string }>;
}

interface CVEditorProps {
  masterCV: CVData;
}

export function CVEditor({ masterCV }: CVEditorProps) {
  const [jobDescription, setJobDescription] = useState('');
  const [matchScore, setMatchScore] = useState(0);
  const [gapAnalysis, setGapAnalysis] = useState<Array<{ skill: string; status: 'matched' | 'partial' | 'missing' }>>([]);

  const handleAnalyzeJD = () => {
    // Simulate AI analysis
    setMatchScore(78);
    setGapAnalysis([
      { skill: 'React', status: 'matched' },
      { skill: 'TypeScript', status: 'matched' },
      { skill: 'AWS', status: 'matched' },
      { skill: 'Kubernetes', status: 'partial' },
      { skill: 'GraphQL', status: 'missing' },
      { skill: 'Rust', status: 'missing' },
    ]);
  };

  const getStatusIcon = (status: 'matched' | 'partial' | 'missing') => {
    switch (status) {
      case 'matched':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'partial':
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'missing':
        return <XCircle className="w-4 h-4 text-danger" />;
    }
  };

  const getStatusBg = (status: 'matched' | 'partial' | 'missing') => {
    switch (status) {
      case 'matched':
        return 'bg-success/10 text-success border-success/30';
      case 'partial':
        return 'bg-warning/10 text-warning border-warning/30';
      case 'missing':
        return 'bg-danger/10 text-danger border-danger/30';
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left Panel: JD Input & Analysis */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Paste Job Description or URL
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job description here or provide a job URL..."
            className="w-full min-h-[300px] p-4 border border-border rounded-lg bg-card text-foreground text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <Button
          onClick={handleAnalyzeJD}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Zap className="w-4 h-4 mr-2" />
          Analyze & Generate Tailored CV
        </Button>

        {gapAnalysis.length > 0 && (
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-foreground mb-3">Skill Gap Analysis</h3>
            <div className="space-y-2">
              {gapAnalysis.map((item, idx) => (
                <div key={idx} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${getStatusBg(item.status)}`}>
                  {getStatusIcon(item.status)}
                  <span className="text-sm font-medium">{item.skill}</span>
                  {item.status === 'matched' && <span className="text-xs ml-auto">Highlighted in CV</span>}
                  {item.status === 'partial' && <span className="text-xs ml-auto">Boost coverage</span>}
                  {item.status === 'missing' && <span className="text-xs ml-auto">Add to profile</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Panel: CV Preview & Match Score */}
      <div className="space-y-4">
        {/* Match Score */}
        {matchScore > 0 && (
          <Card className="bg-gradient-to-br from-primary-light to-card border border-primary/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Match Score</p>
                <p className="text-4xl font-bold text-primary mt-2">{matchScore}%</p>
              </div>
              <div className="w-20 h-20 rounded-full flex items-center justify-center border-4 border-primary/20 bg-primary/5">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{matchScore}</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {matchScore >= 80 ? 'High fit for this role' : matchScore >= 60 ? 'Good fit, some gaps to address' : 'Consider building specific skills first'}
            </p>
          </Card>
        )}

        {/* CV Preview */}
        <Card className="p-6 bg-white border border-border space-y-4 max-h-[500px] overflow-y-auto">
          <div className="border-b border-border pb-4">
            <h4 className="text-xl font-bold text-foreground">{masterCV.name}</h4>
            <p className="text-xs text-muted-foreground mt-1">{masterCV.email} | {masterCV.phone}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Professional Summary</p>
            <p className="text-sm text-foreground leading-relaxed">{masterCV.summary}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Experience</p>
            <div className="space-y-2">
              {masterCV.experience.map((exp, idx) => (
                <div key={idx} className="text-sm">
                  <p className="font-semibold text-foreground">{exp.title}</p>
                  <p className="text-xs text-muted-foreground">{exp.company} • {exp.duration}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Skills</p>
            <div className="flex flex-wrap gap-2">
              {masterCV.skills.map((skill, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
              ))}
            </div>
          </div>

          {matchScore > 0 && (
            <div className="border-t border-border pt-4 flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

import { Zap } from 'lucide-react';
