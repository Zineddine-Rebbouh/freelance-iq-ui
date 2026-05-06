'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: '' },
    { id: 'pipeline', label: 'Pipeline Management', icon: '' },
    { id: 'ai-studio', label: 'Pro Studio', icon: '' },
    { id: 'earnings', label: 'Earnings & Billing', icon: '' },
    { id: 'interviews', label: 'Interviews', icon: '' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: '' },
  ];

  const articles: Record<string, Array<{ title: string; desc: string; content: string }>> = {
    'getting-started': [
      { title: 'Welcome to FreelanceIQ', desc: 'Learn the basics and get started in 5 minutes', content: 'FreelanceIQ is your professional command center for managing freelance work. Start by connecting your platforms, setting your income goal, and uploading your CV.' },
      { title: 'Connect Your Platforms', desc: 'Import opportunities from Upwork, LinkedIn, and more', content: 'Go to Settings → Platforms to connect your accounts. FreelanceIQ will automatically import job opportunities and track your applications.' },
      { title: 'Set Your Income Goal', desc: 'Configure your target monthly revenue', content: 'Navigate to Settings → Profile to set your monthly income target. This helps our system forecast revenue gaps and prioritize the right opportunities.' },
      { title: 'Upload Your Master CV', desc: 'Enable smart tailoring for automatic CV customization', content: 'Upload your base CV in Settings → Profile. The Pro Studio will use this as a foundation to create tailored versions for each opportunity.' },
    ],
    'pipeline': [
      { title: 'Understanding the Kanban Board', desc: 'How to organize and track your opportunities', content: 'The pipeline uses a kanban board with 7 stages: Discovered → Saved → Applied → Screening → Interview → Offer → Closed. Drag cards or click "Next Step" to advance.' },
      { title: 'Match Scores', desc: 'What the match score means and how to interpret it', content: 'Scores above 80% indicate excellent fit. 60-79% is good with some gaps. Below 60% may require additional skills. The score is based on your CV skills vs. job requirements.' },
      { title: 'Bulk Actions', desc: 'Manage multiple opportunities at once', content: 'Select multiple cards to move them between stages, apply tags, or archive. Use the filter bar to narrow down your view first.' },
      { title: 'Custom Filters', desc: 'Find the right opportunities with advanced filtering', content: 'Click the Filter button to filter by platform, match score, budget range, job type, and experience level. Filters persist until you reset them.' },
    ],
    'ai-studio': [
      { title: 'CV Tailoring', desc: 'Auto-customize your CV for each opportunity', content: 'Paste a job description into the CV Tailor tab. Our system will analyze the requirements, highlight matching skills, and generate a tailored CV.' },
      { title: 'Proposal Generator', desc: 'Create compelling proposals with professional assistance', content: 'Select a template in the Proposal tab, fill in the opportunity details, and the system will generate a professional proposal you can edit and send.' },
      { title: 'Cover Letter Builder', desc: 'Write professional cover letters in minutes', content: 'Similar to proposals, select a template and provide context. The system generates personalized cover letters based on your experience and the role.' },
      { title: 'Gap Analysis', desc: 'Identify skill gaps and improvement areas', content: 'After analyzing a job description, the Gap Analysis shows which skills are matched, partially matched, or missing from your profile.' },
    ],
    'earnings': [
      { title: 'Track Invoices', desc: 'Log earnings and manage payment tracking', content: 'Add invoices from the Earnings page. Track status (pending, paid, overdue) and record payments as they come in.' },
      { title: 'Revenue Forecasting', desc: 'Predict future income based on your pipeline', content: 'The system uses your pipeline data and historical patterns to project 90-day income forecasts with confidence levels.' },
      { title: 'Client Profitability', desc: 'Analyze which clients are most profitable', content: 'View effective hourly rates and revenue concentration for each client. High concentration (>40%) triggers a risk warning.' },
      { title: 'Tax Estimation', desc: 'Calculate estimated tax liability', content: 'Based on your earnings data, FreelanceIQ estimates quarterly tax obligations. Note: consult a tax professional for official advice.' },
    ],
    'interviews': [
      { title: 'Interview Prep Briefs', desc: 'Auto-generated company and role research', content: 'When you advance an opportunity to the Interview stage, FreelanceIQ auto-generates a prep brief with company news, culture notes, and role requirements.' },
      { title: 'Mock Q&A', desc: 'Practice interview answers with automated feedback', content: 'The Mock Q&A tab shows predicted questions based on the role. Expand each question to see suggested answer structures, then practice your responses.' },
      { title: 'Question Prediction', desc: 'See likely interview questions for your role', content: 'The system analyzes the job description, company style, and role level to predict likely interview questions sorted by category and difficulty.' },
      { title: 'Post-Interview Reflection', desc: 'Track your performance and improvements', content: 'After each interview, log your experience and rate how well you answered each question. This helps the system improve future predictions.' },
    ],
    'troubleshooting': [
      { title: 'Platform Connection Issues', desc: 'Fix authentication and sync problems', content: 'If your platform disconnects, go to Settings → Platforms and reconnect. Make sure you haven\'t changed your platform password recently.' },
      { title: 'CV Upload Errors', desc: 'Troubleshoot file upload and parsing issues', content: 'Supported formats: PDF, DOC, DOCX. Max file size: 5MB. If parsing fails, try saving your CV as a simpler format without complex formatting.' },
      { title: 'Match Score Questions', desc: 'Understanding low or unexpected scores', content: 'Low scores may mean your CV doesn\'t include relevant keywords. Try updating your skills section and ensuring your experience descriptions match industry terms.' },
      { title: 'Billing & Subscription', desc: 'FAQs about plans and payments', content: 'You can manage your subscription from Settings → Billing. Downgrade or cancel anytime. Refunds are available within 30 days of purchase.' },
    ],
  };

  // Search filter
  const getFilteredArticles = () => {
    if (!searchQuery.trim()) return articles[activeCategory];
    const query = searchQuery.toLowerCase();
    const allArticles = Object.values(articles).flat();
    return allArticles.filter(
      a => a.title.toLowerCase().includes(query) || a.desc.toLowerCase().includes(query) || a.content.toLowerCase().includes(query)
    );
  };

  const filteredArticles = getFilteredArticles();

  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Toast */}
        {toast && (
          <div className="fixed bottom-4 right-4 z-50 bg-foreground text-background px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
            {toast}
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="display-xl text-foreground mb-2">Help Center</h1>
          <p className="text-muted-foreground">Find answers, tutorials, and support</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help articles..."
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary pl-10 bg-input text-foreground"
          />
          <span className="absolute left-3 top-3.5 text-muted-foreground text-xs font-bold">SEARCH</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          {!searchQuery && (
            <div className="lg:col-span-1">
              <div className="space-y-1 sticky top-6">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                      activeCategory === cat.id
                        ? 'bg-primary/10 text-primary font-medium border-l-[3px] border-l-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-sm">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          <div className={searchQuery ? 'lg:col-span-4' : 'lg:col-span-3'}>
            <div className="mb-6">
              <h2 className="heading-lg mb-4">
                {searchQuery
                  ? `Results for "${searchQuery}" (${filteredArticles.length})`
                  : categories.find(c => c.id === activeCategory)?.label}
              </h2>
              <div className="grid gap-4">
                {filteredArticles.map((article, i) => (
                  <Card
                    key={i}
                    className="p-5 hover:border-primary/30 transition-colors cursor-pointer"
                    onClick={() => setExpandedArticle(expandedArticle === i ? null : i)}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium mb-1 text-foreground">{article.title}</h3>
                        <p className="text-sm text-muted-foreground">{article.desc}</p>
                      </div>
                      {expandedArticle === i ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                      )}
                    </div>
                    {expandedArticle === i && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-sm text-foreground leading-relaxed">{article.content}</p>
                      </div>
                    )}
                  </Card>
                ))}
                {filteredArticles.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No articles found for &quot;{searchQuery}&quot;</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="border-t border-border mt-12 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <p className="text-3xl mb-3 text-primary font-bold">CHAT</p>
              <h3 className="font-semibold mb-2">Contact Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Reach our support team via email or live chat
              </p>
              <Button variant="outline" size="sm" onClick={() => showToast('Opening email to support@freelanceiq.com...')}>
                Email Support
              </Button>
            </Card>

            <Card className="p-6 text-center">
              <p className="text-3xl mb-3 text-primary font-bold">DOCS</p>
              <h3 className="font-semibold mb-2">Documentation</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Explore detailed guides and API documentation
              </p>
              <Button variant="outline" size="sm" onClick={() => showToast('Documentation would open in a new tab')}>
                View Docs
              </Button>
            </Card>

            <Card className="p-6 text-center">
              <p className="text-3xl mb-3 text-primary font-bold">VIDEO</p>
              <h3 className="font-semibold mb-2">Video Tutorials</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Watch step-by-step tutorials and walkthroughs
              </p>
              <Button variant="outline" size="sm" onClick={() => showToast('Video tutorials would open in a new tab')}>
                Watch Videos
              </Button>
            </Card>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-2xl mx-auto mt-12 pb-8">
          <h2 className="heading-lg mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: 'How often does FreelanceIQ sync with my platforms?', a: 'New opportunities are fetched every 30 minutes. You can also trigger a manual sync from the Pipeline page.' },
              { q: 'Can I edit the generated proposals?', a: 'Yes, all generated content is fully editable before you send it. We recommend reviewing and personalizing each output.' },
              { q: 'What is the refund policy?', a: 'We offer a 30-day money-back guarantee on all plans. Contact support to initiate a refund.' },
              { q: 'Is my data secure?', a: 'Yes, we use enterprise-grade encryption (AES-256), comply with GDPR, and never share your data with third parties.' },
              { q: 'Can I cancel my subscription anytime?', a: 'Yes, cancel anytime from Settings → Billing with no penalty. Your data is retained for 30 days after cancellation.' },
            ].map((item, i) => (
              <div key={i} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full text-left p-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
                >
                  <p className="font-medium text-sm text-foreground pr-4">{item.q}</p>
                  {expandedFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
