'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, CheckCircle, AlertCircle, Plus, Zap } from 'lucide-react';

const upcomingInterviews = [
  {
    id: '1',
    company: 'TechCorp',
    position: 'Senior Developer',
    date: '2025-06-20',
    time: '2:00 PM',
    type: 'Technical',
    status: 'scheduled',
  },
  {
    id: '2',
    company: 'StartupX',
    position: 'Full Stack Engineer',
    date: '2025-06-22',
    time: '10:00 AM',
    type: 'Behavioral',
    status: 'scheduled',
  },
];

const prepQuestions = [
  {
    question: 'Tell me about your experience with React and state management.',
    category: 'Technical',
    difficulty: 'Medium',
    relevant: true,
  },
  {
    question: 'Describe a situation where you had to work with a difficult team member.',
    category: 'Behavioral',
    difficulty: 'Medium',
    relevant: true,
  },
  {
    question: 'What is your approach to testing and code quality?',
    category: 'Technical',
    difficulty: 'Hard',
    relevant: true,
  },
];

export function InterviewsCenter() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Interview Center</h1>
          <p className="text-sm text-muted-foreground mt-1">Prepare, practice, and track interview progress</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 bg-transparent border-b border-border rounded-none">
          <TabsTrigger value="calendar">Interview Calendar</TabsTrigger>
          <TabsTrigger value="prep">Prep Brief</TabsTrigger>
          <TabsTrigger value="practice">Mock Q&A</TabsTrigger>
        </TabsList>

        {/* Calendar Tab */}
        <TabsContent value="calendar" className="mt-6">
          <div className="space-y-4">
            {upcomingInterviews.map((interview) => (
              <Card key={interview.id} className="p-6 border-l-4 border-l-primary hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{interview.company}</h3>
                      <Badge variant="secondary" className="text-xs">{interview.type}</Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-success/20 text-success border-success/30"
                      >
                        {interview.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{interview.position}</p>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {interview.date}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {interview.time}
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    <Zap className="w-4 h-4 mr-2" />
                    View Prep
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Prep Brief Tab */}
        <TabsContent value="prep" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Company Overview */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Company Overview</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Recent News</p>
                  <ul className="text-sm text-foreground mt-2 space-y-2 list-disc list-inside">
                    <li>Raised Series B funding ($25M) in Q1 2025</li>
                    <li>Expanded to 3 new markets</li>
                    <li>Launched new product line</li>
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Company Culture</p>
                  <p className="text-sm text-foreground mt-2">Growth-oriented, collaborative, strong engineering culture. Remote-first with team gatherings quarterly.</p>
                </div>
              </div>
            </Card>

            {/* Role Requirements */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Role Requirements</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Required Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'TypeScript', 'PostgreSQL'].map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs bg-success/20 text-success border-success/30">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Nice to Have</p>
                  <div className="flex flex-wrap gap-2">
                    {['AWS', 'GraphQL', 'Testing'].map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Practice Q&A Tab */}
        <TabsContent value="practice" className="mt-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Predicted Interview Questions</h3>
              <Button size="sm" variant="outline">
                <Zap className="w-4 h-4 mr-2" />
                Start Mock Interview
              </Button>
            </div>

            <div className="space-y-3">
              {prepQuestions.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setExpandedQuestion(expandedQuestion === idx.toString() ? null : idx.toString())}
                  className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm mb-2">{item.question}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                        <Badge
                          variant="secondary"
                          className={`text-xs ${
                            item.difficulty === 'Hard'
                              ? 'bg-danger/20 text-danger border-danger/30'
                              : 'bg-warning/20 text-warning border-warning/30'
                          }`}
                        >
                          {item.difficulty}
                        </Badge>
                      </div>
                    </div>
                    {item.relevant && <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />}
                  </div>

                  {expandedQuestion === idx.toString() && (
                    <div className="border-t border-border mt-4 pt-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-medium text-foreground">AI Suggested Answer Structure:</span>
                      </p>
                      <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                        <li>Start with a brief context or situation</li>
                        <li>Describe your specific action and approach</li>
                        <li>Highlight the results and impact</li>
                        <li>Connect to the role requirements</li>
                      </ol>
                      <Button size="sm" className="mt-4 w-full bg-accent hover:bg-accent/90">
                        Practice Answer
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
