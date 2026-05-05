'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/ui/button';

interface InvoicePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceNumber?: string;
  amount?: number;
  onSubmit?: (data: PaymentData) => void;
}

interface PaymentData {
  paymentDate: string;
  paymentMethod: string;
  transactionId: string;
  notes: string;
}

export function InvoicePaymentModal({
  isOpen,
  onClose,
  invoiceNumber = 'INV-001',
  amount = 2500,
  onSubmit,
}: InvoicePaymentModalProps) {
  const [formData, setFormData] = useState<PaymentData>({
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'bank_transfer',
    transactionId: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.paymentDate) newErrors.paymentDate = 'Payment date required';
    if (!formData.paymentMethod) newErrors.paymentMethod = 'Payment method required';
    if (!formData.transactionId) newErrors.transactionId = 'Transaction ID/Reference required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit?.(formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Record Payment - ${invoiceNumber}`} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Invoice Summary */}
        <div className="rounded-lg bg-primary-light p-3 border border-primary/20">
          <p className="text-sm text-foreground">
            Invoice <span className="font-semibold">{invoiceNumber}</span> - <span className="font-semibold">${amount.toFixed(2)}</span>
          </p>
        </div>

        {/* Payment Date */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Payment Date</label>
          <input
            type="date"
            name="paymentDate"
            value={formData.paymentDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.paymentDate && <p className="mt-1 text-xs text-danger">{errors.paymentDate}</p>}
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Payment Method</label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select method...</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="paypal">PayPal</option>
            <option value="stripe">Stripe</option>
            <option value="crypto">Cryptocurrency</option>
            <option value="check">Check</option>
            <option value="other">Other</option>
          </select>
          {errors.paymentMethod && <p className="mt-1 text-xs text-danger">{errors.paymentMethod}</p>}
        </div>

        {/* Transaction ID */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Transaction ID / Reference</label>
          <input
            type="text"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleChange}
            placeholder="e.g., TXN-2024-12345"
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.transactionId && <p className="mt-1 text-xs text-danger">{errors.transactionId}</p>}
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Payment notes, receipt details..."
            rows={3}
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>
      </form>

      <div slot="footer" className="flex gap-3 justify-end">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>
          Record Payment
        </Button>
      </div>
    </Modal>
  );
}
