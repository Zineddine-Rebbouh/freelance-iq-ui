'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, CheckCircle, AlertCircle, Plus, Zap, X } from 'lucide-react';
import { Modal } from '@/components/common/Modal';

interface Interview {
  id: string;
  company: string;
  position: string;
  date: string;
  time: string;
  type: string;
  status: string;
}

const initialInterviews: Interview[] = [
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
  const [interviews, setInterviews] = useState<Interview[]>(initialInterviews);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showPrepFor, setShowPrepFor] = useState<string | null>(null);
  const [practicingAnswer, setPracticingAnswer] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [scheduleForm, setScheduleForm] = useState({
    company: '',
    position: '',
    date: '',
    time: '',
    type: 'Technical',
  });

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleScheduleInterview = () => {
    if (!scheduleForm.company || !scheduleForm.position || !scheduleForm.date || !scheduleForm.time) {
      showToastMsg('Please fill in all required fields');
      return;
    }
    const newInterview: Interview = {
      id: `int-${Date.now()}`,
      company: scheduleForm.company,
      position: scheduleForm.position,
      date: scheduleForm.date,
      time: scheduleForm.time,
      type: scheduleForm.type,
      status: 'scheduled',
    };
    setInterviews(prev => [...prev, newInterview]);
    setShowScheduleModal(false);
    setScheduleForm({ company: '', position: '', date: '', time: '', type: 'Technical' });
    showToastMsg(`Interview with ${scheduleForm.company} scheduled!`);
  };

  const handleViewPrep = (interviewId: string) => {
    setShowPrepFor(interviewId);
    setActiveTab('prep');
    showToastMsg('Prep brief loaded for upcoming interview');
  };

  const handleStartMock = () => {
    showToastMsg('Starting mock interview session... (simulation)');
  };

  const handlePracticeAnswer = (idx: number) => {
    setPracticingAnswer(practicingAnswer === idx ? null : idx);
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-foreground text-background px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="display-xl text-foreground">Interview Center</h1>
          <p className="text-sm text-muted-foreground mt-1">Prepare, practice, and track interview progress</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowScheduleModal(true)}>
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
            {interviews.length > 0 ? (
              interviews.map((interview) => (
                <Card key={interview.id} className="p-5 border-l-[3px] border-l-primary hover:shadow-md transition-shadow">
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

                    <Button variant="outline" size="sm" onClick={() => handleViewPrep(interview.id)}>
                      <Zap className="w-4 h-4 mr-2" />
                      View Prep
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No interviews scheduled yet</p>
                <Button onClick={() => setShowScheduleModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule your first interview
                </Button>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Prep Brief Tab */}
        <TabsContent value="prep" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Company Overview */}
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Company Overview</h3>
              <div className="space-y-4">
                <div>
                  <p className="label-sm text-muted-foreground">Recent News</p>
                  <ul className="text-sm text-foreground mt-2 space-y-2 list-disc list-inside">
                    <li>Raised Series B funding ($25M) in Q1 2025</li>
                    <li>Expanded to 3 new markets</li>
                    <li>Launched new product line</li>
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="label-sm text-muted-foreground">Company Culture</p>
                  <p className="text-sm text-foreground mt-2">Growth-oriented, collaborative, strong engineering culture. Remote-first with team gatherings quarterly.</p>
                </div>
              </div>
            </Card>

            {/* Role Requirements */}
            <Card className="p-5">
              <h3 className="font-semibold text-foreground mb-4">Role Requirements</h3>
              <div className="space-y-3">
                <div>
                  <p className="label-sm text-muted-foreground mb-2">Required Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'TypeScript', 'PostgreSQL'].map((skill, idx) => (
                      <span key={idx} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="label-sm text-muted-foreground mb-2">Nice to Have</p>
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
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Predicted Interview Questions</h3>
              <Button size="sm" variant="outline" onClick={handleStartMock}>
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
                        <span className="font-medium text-foreground">Suggested Answer Structure:</span>
                      </p>
                      <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                        <li>Start with a brief context or situation</li>
                        <li>Describe your specific action and approach</li>
                        <li>Highlight the results and impact</li>
                        <li>Connect to the role requirements</li>
                      </ol>

                      {practicingAnswer === idx ? (
                        <div className="mt-4 space-y-3">
                          <textarea
                            placeholder="Type your practice answer here..."
                            className="w-full min-h-[100px] p-3 border border-border rounded-lg bg-input text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                          />
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-success hover:bg-success/90" onClick={() => { setPracticingAnswer(null); showToastMsg('Answer saved!'); }}>
                              Save Answer
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setPracticingAnswer(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button size="sm" className="mt-4 w-full bg-accent hover:bg-accent/90" onClick={(e) => { e.stopPropagation(); handlePracticeAnswer(idx); }}>
                          Practice Answer
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Schedule Interview Modal */}
      <Modal isOpen={showScheduleModal} onClose={() => setShowScheduleModal(false)} title="Schedule Interview" size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Company*</label>
            <input
              type="text"
              value={scheduleForm.company}
              onChange={(e) => setScheduleForm(prev => ({ ...prev, company: e.target.value }))}
              placeholder="e.g., TechCorp"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Position*</label>
            <input
              type="text"
              value={scheduleForm.position}
              onChange={(e) => setScheduleForm(prev => ({ ...prev, position: e.target.value }))}
              placeholder="e.g., Senior Developer"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Date*</label>
              <input
                type="date"
                value={scheduleForm.date}
                onChange={(e) => setScheduleForm(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Time*</label>
              <input
                type="time"
                value={scheduleForm.time}
                onChange={(e) => setScheduleForm(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Interview Type</label>
            <select
              value={scheduleForm.type}
              onChange={(e) => setScheduleForm(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="Technical">Technical</option>
              <option value="Behavioral">Behavioral</option>
              <option value="System Design">System Design</option>
              <option value="Culture Fit">Culture Fit</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <Button variant="outline" onClick={() => setShowScheduleModal(false)}>Cancel</Button>
          <Button onClick={handleScheduleInterview}>Schedule</Button>
        </div>
      </Modal>
    </div>
  );
}
