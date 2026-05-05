import DashboardLayout from '@/components/layout/DashboardLayout';
import { PipelineBoard } from '@/components/pipeline/PipelineBoard';
import { Opportunity } from '@/components/pipeline/OpportunityCard';

const mockOpportunities: Opportunity[] = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    rate: '$85/hr',
    rateType: 'hourly',
    matchScore: 92,
    deadline: '5 days',
    skills: ['React', 'TypeScript', 'Node.js'],
    stage: 'Discovered',
  },
  {
    id: '2',
    title: 'Full Stack Engineer',
    company: 'StartupX',
    rate: '$75/hr',
    rateType: 'hourly',
    matchScore: 78,
    deadline: '3 days',
    skills: ['React', 'PostgreSQL', 'AWS'],
    stage: 'Saved',
  },
  {
    id: '3',
    title: 'Next.js Project',
    company: 'Agency Z',
    rate: '$8,500 fixed',
    rateType: 'fixed',
    matchScore: 85,
    skills: ['Next.js', 'Tailwind CSS'],
    stage: 'Applied',
  },
  {
    id: '4',
    title: 'API Development',
    company: 'ConsultCo',
    rate: '$95/hr',
    rateType: 'hourly',
    matchScore: 88,
    deadline: '10 days',
    skills: ['Node.js', 'GraphQL', 'PostgreSQL'],
    stage: 'Screening',
  },
  {
    id: '5',
    title: 'Technical Interview',
    company: 'TechCorp',
    rate: '$85/hr',
    rateType: 'hourly',
    matchScore: 92,
    skills: ['React', 'System Design'],
    stage: 'Interview',
  },
];

export default function PipelinePage() {
  return (
    <DashboardLayout>
      <PipelineBoard opportunities={mockOpportunities} />
    </DashboardLayout>
  );
}
