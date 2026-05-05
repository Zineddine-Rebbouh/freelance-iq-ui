'use client';

import React, { useState } from 'react';
import { X, Mail, Phone, Globe, DollarSign, MessageSquare, Calendar, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ClientDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: any;
}

export function ClientDetailModal({ isOpen, onClose, client }: ClientDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'communication' | 'history'>('overview');

  if (!isOpen || !client) return null;

  const healthScore = Math.floor(Math.random() * 40) + 60; // 60-100
  const projects = [
    { name: 'Website Redesign', date: 'Jan 2025', amount: 5000, status: 'completed' },
    { name: 'API Development', date: 'Feb 2025', amount: 8000, status: 'completed' },
    { name: 'Mobile App', date: 'Mar 2025', amount: 12000, status: 'in-progress' },
  ];
  const messages = [
    { date: 'Today', content: 'Great work on the latest updates!', sender: 'client' },
    { date: 'Yesterday', content: 'When can you have the next phase ready?', sender: 'client' },
    { date: '2 days ago', content: 'Sending over the final review notes', sender: 'you' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center font-bold text-primary text-lg">
              {client.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{client.name}</h2>
              <p className="text-sm text-muted-foreground">{client.company}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">{healthScore}</div>
              <p className="text-xs text-muted-foreground mt-1">Health Score</p>
            </Card>
            <Card className="p-4 border border-border text-center">
              <div className="text-2xl font-bold text-success">3</div>
              <p className="text-xs text-muted-foreground mt-1">Projects</p>
            </Card>
            <Card className="p-4 border border-border text-center">
              <div className="text-2xl font-bold text-accent">$25k</div>
              <p className="text-xs text-muted-foreground mt-1">Total Earned</p>
            </Card>
            <Card className="p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">5.0</div>
              <p className="text-xs text-muted-foreground mt-1">Rating</p>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Contact Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground">{client.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground">{client.phone || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Website</p>
                  <p className="text-sm font-medium text-primary">{client.website || 'Not provided'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Rate</p>
                  <p className="text-sm font-medium text-foreground">${client.rate || '---'}/hr</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border flex gap-4">
            {(['overview', 'projects', 'communication', 'history'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 font-medium text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Notes</h4>
                <p className="text-sm text-foreground bg-muted/30 p-3 rounded">
                  {client.notes || 'No notes yet. Add notes about this client here.'}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Last Interaction</h4>
                <p className="text-sm text-muted-foreground">5 days ago - Email communication</p>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-3">
              {projects.map((project, idx) => (
                <Card key={idx} className="p-4 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">{project.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{project.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">${project.amount}</p>
                      <Badge variant={project.status === 'completed' ? 'default' : 'secondary'} className="text-xs mt-1">
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Communication Tab */}
          {activeTab === 'communication' && (
            <div className="space-y-4">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`p-3 rounded-lg ${msg.sender === 'you' ? 'bg-primary/10' : 'bg-muted/30'}`}>
                    <p className="text-xs text-muted-foreground mb-1">{msg.date}</p>
                    <p className="text-sm text-foreground">{msg.content}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Send a message..."
                  className="flex-1 px-3 py-2 border border-border rounded-lg bg-input text-foreground text-sm"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">First project started</p>
                  <p className="text-xs text-muted-foreground">January 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <TrendingUp className="w-4 h-4 text-success" />
                <div>
                  <p className="font-medium text-foreground">Revenue growth</p>
                  <p className="text-xs text-muted-foreground">+150% year-over-year</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Total interactions</p>
                  <p className="text-xs text-muted-foreground">47 messages, 12 calls</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card border-t border-border p-6 flex gap-3">
          <Button variant="outline" className="flex-1">
            Send Email
          </Button>
          <Button variant="outline" className="flex-1">
            Schedule Call
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            New Project
          </Button>
        </div>
      </div>
    </div>
  );
}
