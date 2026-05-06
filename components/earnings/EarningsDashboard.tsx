'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle, Plus, Eye, Trash2, Download } from 'lucide-react';
import { AddInvoiceModal } from '@/components/earnings/AddInvoiceModal';
import { InvoicePaymentModal } from '@/components/earnings/InvoicePaymentModal';
import { ConfirmationDialog } from '@/components/common/ConfirmationDialog';

const monthlyData = [
  { month: 'Jan', actual: 5200, projected: 5500, target: 8000 },
  { month: 'Feb', actual: 6800, projected: 7200, target: 8000 },
  { month: 'Mar', actual: 8500, projected: 8800, target: 8000 },
  { month: 'Apr', actual: 7200, projected: 7500, target: 8000 },
  { month: 'May', actual: 8500, projected: 9000, target: 8000 },
  { month: 'Jun', actual: 9200, projected: 9500, target: 8000 },
];

const clientProfitability = [
  { name: 'TechCorp', revenue: 12500, percentage: 32, ratePerHour: 95 },
  { name: 'StartupX', revenue: 8900, percentage: 22, ratePerHour: 85 },
  { name: 'Agency Z', revenue: 7200, percentage: 18, ratePerHour: 70 },
  { name: 'ConsultCo', revenue: 6500, percentage: 16, ratePerHour: 80 },
  { name: 'Other Clients', revenue: 3900, percentage: 12, ratePerHour: 75 },
];

const invoices = [
  { id: '1', client: 'TechCorp', amount: 3500, date: '2025-06-15', status: 'paid', dueDate: '2025-07-15', project: 'Dashboard Redesign' },
  { id: '2', client: 'StartupX', amount: 2200, date: '2025-06-10', status: 'pending', dueDate: '2025-07-10', project: 'API Development' },
  { id: '3', client: 'Agency Z', amount: 1800, date: '2025-06-05', status: 'paid', dueDate: '2025-07-05', project: 'Website Maintenance' },
  { id: '4', client: 'ConsultCo', amount: 2100, date: '2025-05-28', status: 'overdue', dueDate: '2025-06-28', project: 'Consulting Services' },
  { id: '5', client: 'TechCorp', amount: 4200, date: '2025-05-20', status: 'paid', dueDate: '2025-06-20', project: 'Feature Development' },
  { id: '6', client: 'StartupX', amount: 1500, date: '2025-05-15', status: 'paid', dueDate: '2025-06-15', project: 'Bug Fixes' },
];

export function EarningsDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddInvoiceModal, setShowAddInvoiceModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [selectedInvoiceAmount, setSelectedInvoiceAmount] = useState(0);
  const [invoiceList, setInvoiceList] = useState(invoices);
  const [toast, setToast] = useState<string | null>(null);

  const currentMonth = 9200;
  const target = 8000;
  const projection = 9500;
  const lastMonth = 8500;
  const deltaPercent = ((currentMonth - lastMonth) / lastMonth * 100).toFixed(1);

  const concentrationRisk = clientProfitability[0].percentage;

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddInvoice = (data: any) => {
    const newInvoice = {
      id: `inv-${Date.now()}`,
      client: data.client || 'New Client',
      amount: Number(data.amount) || 0,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      dueDate: data.dueDate || '',
      project: data.project || 'New Project',
    };
    setInvoiceList(prev => [newInvoice, ...prev]);
    setShowAddInvoiceModal(false);
    showToastMsg(`Invoice for $${newInvoice.amount} created`);
  };

  const handleRecordPayment = (data: any) => {
    setInvoiceList(prev =>
      prev.map(inv =>
        inv.id === selectedInvoiceId ? { ...inv, status: 'paid' } : inv
      )
    );
    setShowPaymentModal(false);
    showToastMsg('Payment recorded successfully');
  };

  const handleDeleteInvoice = () => {
    setInvoiceList(prev => prev.filter(inv => inv.id !== selectedInvoiceId));
    setShowDeleteConfirm(false);
    showToastMsg('Invoice deleted');
  };

  const openPaymentModal = (invoiceId: string, amount: number) => {
    setSelectedInvoiceId(invoiceId);
    setSelectedInvoiceAmount(amount);
    setShowPaymentModal(true);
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
          <h1 className="display-xl text-foreground">Earnings</h1>
          <p className="text-sm text-muted-foreground mt-1">Financial overview and revenue forecasting</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAddInvoiceModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Invoice
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="label-sm text-muted-foreground">Current Month</p>
              <p className="text-3xl font-bold text-foreground mt-2">${(currentMonth / 1000).toFixed(1)}k</p>
              <p className={`text-xs mt-1 flex items-center gap-1 ${deltaPercent > 0 ? 'text-success' : 'text-danger'}`}>
                {deltaPercent > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(Number(deltaPercent))}% vs last month
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-primary/20" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="label-sm text-muted-foreground">Monthly Target</p>
              <p className="text-3xl font-bold text-foreground mt-2">${(target / 1000).toFixed(1)}k</p>
              <p className="text-xs text-success mt-1">On track (115%)</p>
            </div>
            <TrendingUp className="w-8 h-8 text-success/20" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="label-sm text-muted-foreground">90-Day Projection</p>
              <p className="text-3xl font-bold text-foreground mt-2">${(projection / 1000).toFixed(1)}k</p>
              <p className="text-xs text-muted-foreground mt-1">Confidence: 85%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary/20" />
          </div>
        </Card>

        <Card className={`p-4 border-l-4 ${concentrationRisk > 40 ? 'border-l-danger' : 'border-l-warning'}`}>
          <div className="flex items-start justify-between">
            <div>
              <p className="label-sm text-muted-foreground">Top Client Risk</p>
              <p className="text-3xl font-bold text-foreground mt-2">{concentrationRisk}%</p>
              <p className={`text-xs mt-1 ${concentrationRisk > 40 ? 'text-danger' : 'text-warning'} flex items-center gap-1`}>
                <AlertCircle className="w-3 h-3" />
                {concentrationRisk > 40 ? 'High risk' : 'Monitor'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 bg-transparent border-b border-border rounded-none">
          <TabsTrigger value="overview">Revenue Chart</TabsTrigger>
          <TabsTrigger value="profitability">Client Profitability</TabsTrigger>
          <TabsTrigger value="invoices">Invoice Tracker</TabsTrigger>
        </TabsList>

        {/* Revenue Chart Tab */}
        <TabsContent value="overview" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Actual vs Projected Revenue</h3>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => `$${value}`}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="Actual"
                />
                <Area
                  type="monotone"
                  dataKey="target"
                  stroke="#059669"
                  strokeWidth={2}
                  fill="url(#colorTarget)"
                  name="Target"
                  opacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* Client Profitability Tab */}
        <TabsContent value="profitability" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Client Profitability</h3>
            <div className="space-y-4">
              {clientProfitability.map((client, idx) => (
                <div key={idx} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-foreground">{client.name}</p>
                      <p className="text-xs text-muted-foreground">${client.ratePerHour}/hr effective rate</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">${(client.revenue / 1000).toFixed(1)}k</p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${client.percentage > 40 ? 'bg-danger' : client.percentage > 30 ? 'bg-warning' : 'bg-success'}`}
                      style={{ width: `${client.percentage}%` }}
                    />
                  </div>
                  <p className={`text-xs mt-2 font-medium ${client.percentage > 40 ? 'text-danger' : 'text-muted-foreground'}`}>
                    {client.percentage}% of income
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Invoice Tracker Tab */}
        <TabsContent value="invoices" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Recent Invoices</h3>
            <div className="space-y-3">
              {invoiceList.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{invoice.client}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold text-foreground">${invoice.amount}</p>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${invoice.status === 'paid' ? 'bg-success/20 text-success border-success/30' : invoice.status === 'pending' ? 'bg-warning/20 text-warning border-warning/30' : 'bg-danger/20 text-danger border-danger/30'}`}
                    >
                      {invoice.status}
                    </Badge>
                    <button
                      onClick={() => openPaymentModal(invoice.id, invoice.amount)}
                      className="p-1 rounded hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
                      title="Record payment"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedInvoiceId(invoice.id);
                        setShowDeleteConfirm(true);
                      }}
                      className="p-1 rounded hover:bg-danger/10 transition-colors text-muted-foreground hover:text-danger"
                      title="Delete invoice"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <AddInvoiceModal isOpen={showAddInvoiceModal} onClose={() => setShowAddInvoiceModal(false)} onSubmit={handleAddInvoice} />
      <InvoicePaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        invoiceNumber={`INV-${selectedInvoiceId}`}
        amount={selectedInvoiceAmount}
        onSubmit={handleRecordPayment}
      />
      <ConfirmationDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteInvoice}
        title="Delete Invoice"
        message="Are you sure you want to delete this invoice? This action cannot be undone."
        confirmText="Delete"
        cancelText="Keep Invoice"
        variant="danger"
      />
    </div>
  );
}
