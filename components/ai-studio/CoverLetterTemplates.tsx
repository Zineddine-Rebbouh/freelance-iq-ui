'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Sparkles, Copy, Download } from 'lucide-react';

const COVER_LETTER_TEMPLATES = [
  {
    id: 1,
    name: 'Confident & Direct',
    description: 'Straight to the point - shows expertise',
    tone: 'Professional',
    content: `Dear Hiring Manager,

I am a [Your Role] with [X years] of professional experience delivering high-impact results. Your job posting immediately caught my attention because my background aligns perfectly with your requirements.

In my current role at [Company], I have:
- Led projects resulting in [measurable outcome]
- Collaborated with cross-functional teams to [achievement]
- Developed expertise in [relevant skills matching job]

What excites me about this opportunity is [specific reason why you want this role]. I'm confident I can bring similar value to your team while continuing to grow my skills in [area].

I would welcome the opportunity to discuss how my experience can contribute to your team's success.

Best regards,
[Your Name]`
  },
  {
    id: 2,
    name: 'Passionate Story',
    description: 'Personal narrative with genuine enthusiasm',
    tone: 'Friendly',
    content: `Hi [Hiring Manager Name],

I'm genuinely excited about the [Position] role at [Company]. Here's why:

When I first encountered [relevant technology/problem], I was immediately drawn to it because [your motivation]. Since then, I've dedicated myself to mastering [relevant skills], and I've loved every minute.

Over the past [X years], I've had the privilege of working on [projects/accomplishments]. But what I'm most proud of is not just what I built - it's the impact it had. We [specific result].

What resonates with me about your company is [genuine research-backed reason]. I believe my passion for [relevant area] and my experience with [specific skills] would make me a great addition to your team.

I'd love to chat about how we can work together to [company goal/challenge].

Looking forward to connecting!

[Your Name]`
  },
  {
    id: 3,
    name: 'Problem Solver',
    description: 'Focuses on solving their challenges',
    tone: 'Strategic',
    content: `Dear [Company Name] Hiring Team,

I understand you're looking for someone who can [job requirement]. I've spent the last [X years] solving exactly that challenge.

Your Job Posting Analysis:
✓ You need expertise in [skill] - I have 5+ years
✓ You want someone who can [achievement] - I did this for [previous company]
✓ You value [culture trait] - It's core to how I work

Why I'm Different:
Unlike typical candidates, I bring [unique qualification]. This means I can [specific benefit] immediately, without extensive onboarding.

What You Can Expect:
- Hands-on contribution to [project/team]
- Mentorship to [junior team members] 
- Innovation in [area of expertise]
- Commitment to [company value]

I've already thought about how I'd approach your [specific challenge], and I'd love to share my ideas with you.

When can we schedule a call?

Best,
[Your Name]`
  },
  {
    id: 4,
    name: 'Growth-Oriented',
    description: 'Emphasizes learning and partnership',
    tone: 'Collaborative',
    content: `Hello [Hiring Manager],

I'm [Your Name], and I'm genuinely interested in the [Position] at [Company] because I see it as the perfect next step in my growth journey.

My Background:
For the past [X years], I've built expertise in [core skills]. I've gone from [starting point] to [current achievement] through continuous learning and dedication.

Why This Role Excites Me:
1. I'll get to work with [technology/methodology] at scale
2. Your team is solving [problem] in ways I find innovative
3. I see opportunities to contribute in [specific area] while learning [new skill]

My Commitment:
I'm not just looking for a job - I'm looking to grow and contribute. I promise to:
- Come in every day ready to learn and add value
- Collaborate openly with team members
- Take on challenges that push my boundaries
- Deliver quality work consistently

I believe great work happens when people are genuinely invested in both the mission and their own growth. I'm ready for that kind of partnership.

Would you be open to a conversation?

Thanks for considering my application.
[Your Name]`
  },
  {
    id: 5,
    name: 'Achievement-Focused',
    description: 'Highlights measurable results',
    tone: 'Professional',
    content: `Dear [Hiring Manager],

Your open [Position] role represents an exciting opportunity to apply my proven track record of delivering measurable results.

Key Achievements:
• Increased [metric] by 300% through [initiative]
• Reduced [cost/time] by 45% via [process improvement]
• Led team of [X] to deliver [project] 2 weeks early
• Generated $[X] in additional revenue through [strategy]

Why I'm a Strong Fit:
The job requires [requirement] - I've consistently delivered this at [scale/scope]. For example, [specific example with numbers].

What I'll Bring to Your Team:
- Proven ability to [key skill] with documented success
- Experience managing [relevant scope]
- Track record of [relevant achievement]
- Passion for [relevant field]

I'm confident these skills directly transfer to driving success in your organization. I'd welcome discussing how my achievements align with your team's goals.

Sincerely,
[Your Name]`
  },
  {
    id: 6,
    name: 'Startup/Growth Pitch',
    description: 'Energetic and forward-thinking',
    tone: 'Startup',
    content: `Hi [Team],

I'm [Your Name], and I'm excited about what you're building at [Company].

Why This Matters to Me:
I've been following your company since [reference], and I genuinely believe you're going to [company vision]. I want to be part of that mission.

What I Bring:
- Experience scaling from 0-100 in [metric]
- Scrappy, results-oriented approach to [skill area]
- Ability to wear multiple hats and get things done
- Genuine passion for [your industry/focus]

Why I'm a Fit:
You're in hypergrowth mode, and you need people who thrive in ambiguity. That's exactly where I thrive. I've been in early-stage environments before, and I loved the speed, the learning, and the impact.

My Vision for Impact:
In the first 90 days, I'll [specific contribution]. In the first year, I'll help you [bigger vision].

I'm ready to invest in your growth because I believe in your mission.

Let's grab coffee and talk about building something great?

[Your Name]`
  }
];

interface CoverLetterTemplatesProps {
  onSelectTemplate: (template: any) => void;
}

export function CoverLetterTemplates({ onSelectTemplate }: CoverLetterTemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [toneFilter, setToneFilter] = useState<string | null>(null);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredTemplates = toneFilter
    ? COVER_LETTER_TEMPLATES.filter(t => t.tone === toneFilter)
    : COVER_LETTER_TEMPLATES;

  if (selectedTemplate) {
    const template = COVER_LETTER_TEMPLATES.find(t => t.id === selectedTemplate)!;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{template.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary">{template.tone}</Badge>
              <p className="text-sm text-muted-foreground">{template.description}</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedTemplate(null)}
            className="text-primary hover:underline font-medium"
          >
            Back
          </button>
        </div>

        <Card className="p-6 border border-border">
          <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
            {template.content}
          </div>
        </Card>

        <div className="flex gap-3">
          <Button onClick={() => handleCopy(template.content)} className="flex-1" variant="outline">
            <Copy className="w-4 h-4 mr-2" />
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button onClick={() => handleCopy(template.content)} className="flex-1 bg-primary hover:bg-primary/90">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Cover Letter Templates</h2>
        <p className="text-sm text-muted-foreground">Choose a template and customize it for each application</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['Professional', 'Friendly', 'Strategic', 'Collaborative', 'Startup'].map(tone => (
          <button
            key={tone}
            onClick={() => setToneFilter(toneFilter === tone ? null : tone)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              toneFilter === tone
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            {tone}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTemplates.map(template => (
          <Card
            key={template.id}
            className="p-5 border border-border hover:border-primary/50 cursor-pointer transition-all hover:shadow-md"
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{template.name}</h3>
                  <Badge variant="outline" className="mt-1 text-xs">{template.tone}</Badge>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
            <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
              Use Template
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
