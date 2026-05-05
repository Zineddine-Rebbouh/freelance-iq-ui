import DashboardLayout from '@/components/layout/DashboardLayout';
import { ClientsCRM } from '@/components/clients/ClientsCRM';

export default function ClientsPage() {
  return (
    <DashboardLayout>
      <ClientsCRM />
    </DashboardLayout>
  );
}
