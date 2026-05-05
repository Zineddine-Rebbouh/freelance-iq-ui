import DashboardLayout from '@/components/layout/DashboardLayout';
import { SettingsPage } from '@/components/settings/SettingsPage';

export const metadata = {
  title: 'Settings | FreelanceIQ',
  description: 'Manage your account and preferences',
};

export default function SettingsPageRoute() {
  return (
    <DashboardLayout>
      <SettingsPage />
    </DashboardLayout>
  );
}
