'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Sparkles, Copy, Download } from 'lucide-react';

const PROPOSAL_TEMPLATES = [
  {
    id: 1,
    name: 'Concise Professional',
    description: 'Short and direct - best for quick turnarounds',
    category: 'Professional',
    preview: `I've reviewed your project requirements and I'm confident I can deliver exceptional results. With 5+ years of experience in similar projects, I understand your needs and can provide a timeline of 2-3 weeks. My approach focuses on quality and timely delivery.`,
    fullContent: `Dear Hiring Manager,

Thank you for considering my proposal. I've carefully reviewed your project requirements and am excited about the opportunity to contribute my expertise.

**Why I'm a Good Fit:**
- 5+ years of relevant experience
- Proven track record with similar projects
- Strong attention to detail and quality

**My Approach:**
1. Initial discovery and clarification (2-3 days)
2. Development and implementation (2-3 weeks)
3. Testing and refinement (3-5 days)
4. Delivery and support

**Timeline & Deliverables:**
- Project duration: 2-3 weeks
- Milestone-based updates every Friday
- Final delivery with documentation

I'm committed to ensuring your satisfaction and am ready to start immediately. Looking forward to discussing this further.

Best regards,
[Your Name]`
  },
  {
    id: 2,
    name: 'Detailed Expert Pitch',
    description: 'In-depth showcase for complex projects',
    category: 'Professional',
    preview: `I bring deep expertise in your project domain with a proven methodology for complex implementations. My approach includes comprehensive planning, iterative development, and detailed documentation to ensure project success and knowledge transfer.`,
    fullContent: `Dear [Client Name],

Thank you for this opportunity. After thoroughly analyzing your project scope, I'm confident my expertise and methodology will deliver exceptional value.

**My Expertise:**
- 8+ years in [specific domain]
- Successfully delivered 50+ projects
- Expert in [key technologies/skills]

**Proposed Solution:**
Your project presents several technical challenges that I've successfully addressed in similar engagements. My approach involves:

1. **Discovery Phase (Week 1)**
   - Detailed requirements analysis
   - Architecture planning
   - Risk assessment and mitigation

2. **Development Phase (Weeks 2-4)**
   - Agile iterative development
   - Weekly status updates
   - Regular stakeholder communication

3. **Quality Assurance (Week 5)**
   - Comprehensive testing
   - Performance optimization
   - Documentation

4. **Deployment & Support (Week 6)**
   - Production deployment
   - Training and handoff
   - 30-day post-launch support

**Investment & ROI:**
Your investment will be recovered through improved efficiency and measurable results within 3 months.

I'm excited to bring this vision to life and look forward to discussing next steps.

Respectfully,
[Your Name]`
  },
  {
    id: 3,
    name: 'Friendly Collaborative',
    description: 'Warm tone emphasizing partnership',
    category: 'Friendly',
    preview: `I'm excited about partnering with you on this project! I genuinely believe we can create something amazing together. Let me bring my experience and passion to help you achieve your goals while building a great working relationship.`,
    fullContent: `Hi [Client Name],

First, thanks so much for reaching out! I'm genuinely excited about your project and think we'd be a great fit to work together.

**Here's What I Bring:**
- Real passion for [your industry/niche]
- Hands-on experience with similar projects
- A collaborative approach to problem-solving
- Commitment to clear communication every step

**How I Work:**
I believe in partnerships, not just contracts. Here's what you can expect:

**Week 1:** Get to know your vision, ask smart questions, plan everything
**Weeks 2-4:** Build something great with regular check-ins (twice weekly)
**Week 5:** Perfect it - make sure everything exceeds expectations
**Week 6:** Hand it over with full support and documentation

**Why You'll Love Working With Me:**
✓ Responsive - you'll hear back within 24 hours
✓ Transparent - open communication about progress, challenges, and solutions
✓ Quality-focused - your success is my success
✓ Flexible - happy to adapt to your needs and timeline

I'm ready to dive in whenever you are. Let's create something awesome together!

Cheers,
[Your Name]`
  },
  {
    id: 4,
    name: 'Results-Driven',
    description: 'Focus on measurable outcomes and ROI',
    category: 'Professional',
    preview: `Based on my analysis of your brief, I can deliver 40% faster turnaround than industry standard while maintaining premium quality. Expect measurable improvements in efficiency and a clear ROI within 90 days.`,
    fullContent: `Dear [Client Name],

After reviewing your requirements, I'm prepared to deliver exceptional results with measurable impact.

**Expected Outcomes:**
- 40% faster delivery than industry average
- 99.9% uptime guarantee
- Zero-defect quality assurance
- ROI within 90 days

**Competitive Advantages:**
My methodology consistently outperforms because:
- Proven processes refined over 100+ projects
- Cutting-edge technologies and best practices
- Data-driven approach to optimization
- Continuous improvement mindset

**Project Roadmap:**
Phase 1 (Days 1-5): Foundation & Planning
Phase 2 (Days 6-20): Core Development
Phase 3 (Days 21-30): Enhancement & Optimization
Phase 4 (Days 31-35): Testing & Deployment

**Investment Summary:**
- Cost: [Budget]
- Timeline: 35 days
- Expected ROI: [X]%
- Break-even: 90 days

**Success Metrics:**
We'll track and report on: Performance metrics, Quality scores, Timeline adherence, Cost efficiency

Ready to deliver results. Let's get started.

Best regards,
[Your Name]`
  },
  {
    id: 5,
    name: 'Startup/Growth Focus',
    description: 'Perfect for emerging companies and startups',
    category: 'Growth',
    preview: `I get startups. I understand the need for speed, agility, and lean budgets. Let's build your MVP fast, stay flexible for pivots, and scale smartly. I'm invested in your success story.`,
    fullContent: `Hi [Founder Name],

I love working with startups because I get it - you need to move fast, stay lean, and validate ideas quickly.

**Why I'm Perfect for Startups:**
- Built and shipped 20+ MVPs in record time
- Comfortable with ambiguity and rapid pivots
- Cost-conscious without sacrificing quality
- Passionate about helping new ventures succeed

**The Startup-Friendly Approach:**
1. **Speed** - Get your MVP to market in 3-4 weeks
2. **Flexibility** - Easy to adjust features based on user feedback
3. **Lean** - Only build what you need now
4. **Scale Ready** - Architecture that grows with you

**Timeline:**
- Week 1: Core features and foundation
- Week 2: Additional features and polish
- Week 3: Beta testing and refinement
- Week 4: Launch ready

**Pricing for Startups:**
I offer flexible engagement options:
- Fixed price for MVP
- Equity participation (for high-potential startups)
- Revenue share arrangements
- Extended support packages

**What's Included:**
✓ Full development and deployment
✓ Initial documentation
✓ 60 days of support and bug fixes
✓ Training for your team

Let's build something great together and disrupt the market!

All in,
[Your Name]`
  }
];

interface ProposalTemplatesProps {
  onSelectTemplate: (template: any) => void;
}

export function ProposalTemplates({ onSelectTemplate }: ProposalTemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (selectedTemplate) {
    const template = PROPOSAL_TEMPLATES.find(t => t.id === selectedTemplate)!;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{template.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
          </div>
          <button
            onClick={() => setSelectedTemplate(null)}
            className="text-primary hover:underline font-medium"
          >
            Back to templates
          </button>
        </div>

        <Card className="p-6 border border-border">
          <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
            {template.fullContent}
          </div>
        </Card>

        <div className="flex gap-3">
          <Button onClick={() => handleCopy(template.fullContent)} className="flex-1" variant="outline">
            <Copy className="w-4 h-4 mr-2" />
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </Button>
          <Button onClick={() => handleCopy(template.fullContent)} className="flex-1 bg-primary hover:bg-primary/90">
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
        <h2 className="text-2xl font-bold text-foreground mb-2">Proposal Templates</h2>
        <p className="text-sm text-muted-foreground">Choose a template and customize it for your proposal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROPOSAL_TEMPLATES.map(template => (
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
                  <p className="text-xs text-muted-foreground">{template.category}</p>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
            <p className="text-sm text-foreground line-clamp-3 mb-4">{template.preview}</p>
            <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
              Use Template
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
