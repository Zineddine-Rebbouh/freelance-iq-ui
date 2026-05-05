import DashboardLayout from '@/components/layout/DashboardLayout';
import { EarningsDashboard } from '@/components/earnings/EarningsDashboard';

export default function EarningsPage() {
  return (
    <DashboardLayout>
      <EarningsDashboard />
    </DashboardLayout>
  );
}
