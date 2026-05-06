'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, FileText, TrendingUp, Plus, Mail, AlertCircle } from 'lucide-react';
import { AddClientModal } from '@/components/clients/AddClientModal';
import { ClientDetailModal } from '@/components/clients/ClientDetailModal';

interface Client {
  id: string;
  name: string;
  status: string;
  totalRevenue: number;
  projects: number;
  lastContact: string;
  healthScore: number;
  reEngagementAlert: boolean;
  email?: string;
  company?: string;
  phone?: string;
  website?: string;
  rate?: string;
  notes?: string;
}

const initialClients: Client[] = [
  {
    id: '1',
    name: 'TechCorp',
    status: 'active',
    totalRevenue: 42500,
    projects: 8,
    lastContact: '2 days ago',
    healthScore: 95,
    reEngagementAlert: false,
    email: 'contact@techcorp.com',
    company: 'TechCorp Inc.',
  },
  {
    id: '2',
    name: 'StartupX',
    status: 'active',
    totalRevenue: 28900,
    projects: 5,
    lastContact: '1 week ago',
    healthScore: 82,
    reEngagementAlert: false,
    email: 'team@startupx.io',
    company: 'StartupX',
  },
  {
    id: '3',
    name: 'Agency Z',
    status: 'paused',
    totalRevenue: 15200,
    projects: 3,
    lastContact: '3 weeks ago',
    healthScore: 65,
    reEngagementAlert: true,
    email: 'hello@agencyz.com',
    company: 'Agency Z LLC',
  },
  {
    id: '4',
    name: 'ConsultCo',
    status: 'past',
    totalRevenue: 24500,
    projects: 6,
    lastContact: '2 months ago',
    healthScore: 45,
    reEngagementAlert: true,
    email: 'info@consultco.com',
    company: 'ConsultCo',
  },
];

const recentProjects = [
  { client: 'TechCorp', project: 'Dashboard Redesign', amount: 8500, status: 'completed', date: '2025-06-01' },
  { client: 'StartupX', project: 'API Development', amount: 6200, status: 'in-progress', date: '2025-05-20' },
  { client: 'Agency Z', project: 'Website Maintenance', amount: 1500, status: 'completed', date: '2025-04-15' },
];

export function ClientsCRM() {
  const [activeTab, setActiveTab] = useState('clients');
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [selectedClient, setSelectedClient] = useState<Client>(clients[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailClient, setDetailClient] = useState<Client | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddClient = (data: any) => {
    const newClient: Client = {
      id: `client-${Date.now()}`,
      name: data.name,
      status: 'active',
      totalRevenue: 0,
      projects: 0,
      lastContact: 'Just now',
      healthScore: 100,
      reEngagementAlert: false,
      email: data.email,
      company: data.company,
      phone: data.phone,
      website: data.website,
      rate: data.rate,
      notes: data.notes,
    };
    setClients(prev => [newClient, ...prev]);
    setShowAddModal(false);
    showToast(`Added "${data.name}" to clients`);
  };

  const handleOpenDetail = (client: Client) => {
    setDetailClient(client);
    setShowDetailModal(true);
  };

  const handleMessage = (client: Client) => {
    showToast(`Opening message to ${client.name}...`);
  };

  const handleEmail = (client: Client) => {
    if (client.email) {
      window.open(`mailto:${client.email}`);
    } else {
      showToast(`No email available for ${client.name}`);
    }
  };

  const handleSendReengagement = (client: Client) => {
    showToast(`Re-engagement message sent to ${client.name}!`);
    setClients(prev =>
      prev.map(c =>
        c.id === client.id ? { ...c, reEngagementAlert: false, lastContact: 'Just now' } : c
      )
    );
  };

  const handleScheduleReengagement = (client: Client) => {
    showToast(`Re-engagement scheduled for ${client.name}`);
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
          <h1 className="display-xl text-foreground">Clients</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage relationships, track projects, and identify re-engagement opportunities</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Client
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 bg-transparent border-b border-border rounded-none">
          <TabsTrigger value="clients">Client Portfolio</TabsTrigger>
          <TabsTrigger value="projects">Project History</TabsTrigger>
          <TabsTrigger value="reengagement">Re-engagement Queue</TabsTrigger>
        </TabsList>

        {/* Client Portfolio Tab */}
        <TabsContent value="clients" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {clients.map((client) => (
              <Card
                key={client.id}
                onClick={() => {
                  setSelectedClient(client);
                  handleOpenDetail(client);
                }}
                className={`p-5 cursor-pointer hover:shadow-md transition-all border-l-[3px] ${
                  selectedClient.id === client.id
                    ? 'border-l-primary bg-primary-light'
                    : client.status === 'active'
                    ? 'border-l-success'
                    : client.status === 'paused'
                    ? 'border-l-warning'
                    : 'border-l-muted'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 bg-primary/20">
                      <AvatarFallback className="text-primary font-semibold">
                        {client.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{client.name}</h3>
                      <Badge
                        variant="secondary"
                        className={`text-xs mt-1 ${
                          client.status === 'active'
                            ? 'bg-success/20 text-success border-success/30'
                            : client.status === 'paused'
                            ? 'bg-warning/20 text-warning border-warning/30'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {client.status}
                      </Badge>
                    </div>
                  </div>

                  {client.reEngagementAlert && (
                    <AlertCircle className="w-5 h-5 text-warning flex-shrink-0" />
                  )}
                </div>

                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <p className="label-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-lg font-bold text-foreground">${(client.totalRevenue / 1000).toFixed(1)}k</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="label-sm text-muted-foreground">Projects</p>
                    <p className="text-lg font-bold text-foreground">{client.projects}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="label-sm text-muted-foreground">Last Contact</p>
                    <p className="text-sm text-muted-foreground">{client.lastContact}</p>
                  </div>

                  <div className="border-t border-border pt-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="label-sm text-muted-foreground">Health Score</p>
                      <p className={`font-semibold ${client.healthScore >= 80 ? 'text-success' : client.healthScore >= 60 ? 'text-warning' : 'text-danger'}`}>
                        {client.healthScore}%
                      </p>
                    </div>
                    <div className="w-full bg-muted rounded h-2">
                      <div
                        className={`h-2 rounded ${client.healthScore >= 80 ? 'bg-success' : client.healthScore >= 60 ? 'bg-warning' : 'bg-danger'}`}
                        style={{ width: `${client.healthScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1" onClick={(e) => { e.stopPropagation(); handleMessage(client); }}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" onClick={(e) => { e.stopPropagation(); handleEmail(client); }}>
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Project History Tab */}
        <TabsContent value="projects" className="mt-6">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Recent Projects</h3>
            <div className="space-y-3">
              {recentProjects.map((project, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{project.project}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {project.client} • {project.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold text-foreground">${project.amount}</p>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        project.status === 'completed'
                          ? 'bg-success/20 text-success border-success/30'
                          : 'bg-primary/20 text-primary border-primary/30'
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Re-engagement Queue Tab */}
        <TabsContent value="reengagement" className="mt-6">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Clients Needing Re-engagement</h3>
            <div className="space-y-3">
              {clients
                .filter((c) => c.reEngagementAlert)
                .map((client) => (
                  <div key={client.id} className="p-4 border border-warning/30 bg-warning/5 rounded-lg">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-medium text-foreground">{client.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          No contact for {client.lastContact}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-warning/20 text-warning border-warning/30">
                        {client.healthScore}% health
                      </Badge>
                    </div>

                    <div className="bg-card border border-border rounded p-3 mb-3">
                      <p className="label-sm text-muted-foreground mb-2">AI-drafted Message</p>
                      <p className="text-sm text-foreground">
                        Hi {client.name}! I hope you&apos;re doing well. I wanted to reconnect and see if there are any upcoming projects you&apos;d like assistance with.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" onClick={() => handleSendReengagement(client)}>
                        Send
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => handleScheduleReengagement(client)}>
                        Schedule for Later
                      </Button>
                    </div>
                  </div>
                ))}
              {clients.filter(c => c.reEngagementAlert).length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">All clients are up to date! 🎉</p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <AddClientModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onSubmit={handleAddClient} />
      <ClientDetailModal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} client={detailClient} />
    </div>
  );
}
