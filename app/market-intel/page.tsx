import DashboardLayout from '@/components/layout/DashboardLayout';
import { MarketIntelFeed } from '@/components/market-intel/MarketIntelFeed';

export default function MarketIntelPage() {
  return (
    <DashboardLayout>
      <MarketIntelFeed />
    </DashboardLayout>
  );
}
