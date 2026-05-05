'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState('getting-started');

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: '🚀' },
    { id: 'pipeline', label: 'Pipeline Management', icon: '💼' },
    { id: 'ai-studio', label: 'AI Studio', icon: '⚡' },
    { id: 'earnings', label: 'Earnings & Billing', icon: '💰' },
    { id: 'interviews', label: 'Interviews', icon: '🎤' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: '🔧' },
  ];

  const articles: Record<string, Array<{ title: string; desc: string; href: string }>> = {
    'getting-started': [
      { title: 'Welcome to FreelanceIQ', desc: 'Learn the basics and get started in 5 minutes', href: '#' },
      { title: 'Connect Your Platforms', desc: 'Import opportunities from Upwork, LinkedIn, and more', href: '#' },
      { title: 'Set Your Income Goal', desc: 'Configure your target monthly revenue', href: '#' },
      { title: 'Upload Your Master CV', desc: 'Enable AI tailoring for automatic CV customization', href: '#' },
    ],
    'pipeline': [
      { title: 'Understanding the Kanban Board', desc: 'How to organize and track your opportunities', href: '#' },
      { title: 'AI Match Scores', desc: 'What the match score means and how to interpret it', href: '#' },
      { title: 'Bulk Actions', desc: 'Manage multiple opportunities at once', href: '#' },
      { title: 'Custom Filters', desc: 'Find the right opportunities with advanced filtering', href: '#' },
    ],
    'ai-studio': [
      { title: 'CV Tailoring', desc: 'Auto-customize your CV for each opportunity', href: '#' },
      { title: 'Proposal Generator', desc: 'Create compelling proposals with AI assistance', href: '#' },
      { title: 'Cover Letter Builder', desc: 'Write professional cover letters in minutes', href: '#' },
      { title: 'Gap Analysis', desc: 'Identify skill gaps and improvement areas', href: '#' },
    ],
    'earnings': [
      { title: 'Track Invoices', desc: 'Log earnings and manage payment tracking', href: '#' },
      { title: 'Revenue Forecasting', desc: 'Predict future income based on your pipeline', href: '#' },
      { title: 'Client Profitability', desc: 'Analyze which clients are most profitable', href: '#' },
      { title: 'Tax Estimation', desc: 'Calculate estimated tax liability', href: '#' },
    ],
    'interviews': [
      { title: 'Interview Prep Briefs', desc: 'Auto-generated company and role research', href: '#' },
      { title: 'Mock Q&A', desc: 'Practice interview answers with AI feedback', href: '#' },
      { title: 'Question Prediction', desc: 'See likely interview questions for your role', href: '#' },
      { title: 'Post-Interview Reflection', desc: 'Track your performance and improvements', href: '#' },
    ],
    'troubleshooting': [
      { title: 'Platform Connection Issues', desc: 'Fix authentication and sync problems', href: '#' },
      { title: 'CV Upload Errors', desc: 'Troubleshoot file upload and parsing issues', href: '#' },
      { title: 'Match Score Questions', desc: 'Understanding low or unexpected scores', href: '#' },
      { title: 'Billing & Subscription', desc: 'FAQs about plans and payments', href: '#' },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
            ← Back to Dashboard
          </Link>
          <h1 className="display-xl font-display mb-2">Help Center</h1>
          <p className="text-muted-foreground">Find answers, tutorials, and support</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Search help articles..."
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary pl-10"
          />
          <span className="absolute left-3 top-3.5 text-muted-foreground">🔍</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-2 sticky top-6">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span className="text-sm">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="heading-lg mb-4">
                {categories.find(c => c.id === activeCategory)?.label}
              </h2>
              <div className="grid gap-4">
                {articles[activeCategory].map((article, i) => (
                  <Card key={i} className="p-4 hover:border-primary transition-colors cursor-pointer">
                    <Link href={article.href}>
                      <h3 className="font-medium mb-1">{article.title}</h3>
                      <p className="text-sm text-muted-foreground">{article.desc}</p>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <p className="text-3xl mb-3">💬</p>
              <h3 className="font-semibold mb-2">Contact Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Reach our support team via email or live chat
              </p>
              <Button variant="outline" size="sm">Email Support</Button>
            </Card>

            <Card className="p-6 text-center">
              <p className="text-3xl mb-3">📚</p>
              <h3 className="font-semibold mb-2">Documentation</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Explore detailed guides and API documentation
              </p>
              <Button variant="outline" size="sm">View Docs</Button>
            </Card>

            <Card className="p-6 text-center">
              <p className="text-3xl mb-3">🎓</p>
              <h3 className="font-semibold mb-2">Video Tutorials</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Watch step-by-step tutorials and walkthroughs
              </p>
              <Button variant="outline" size="sm">Watch Videos</Button>
            </Card>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <h2 className="heading-lg mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: 'How often does FreelanceIQ sync with my platforms?', a: 'New opportunities are fetched every 30 minutes.' },
            { q: 'Can I edit the AI-generated proposals?', a: 'Yes, all AI content is fully editable before you send it.' },
            { q: 'What is the refund policy?', a: 'We offer a 30-day money-back guarantee on all plans.' },
            { q: 'Is my data secure?', a: 'Yes, we use enterprise-grade encryption and comply with GDPR.' },
            { q: 'Can I cancel my subscription anytime?', a: 'Yes, cancel anytime from your settings with no penalty.' },
          ].map((item, i) => (
            <div key={i} className="border border-border rounded-lg p-4">
              <p className="font-medium mb-2">{item.q}</p>
              <p className="text-sm text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
