import { AnalyticsSection } from "@/components/dashboard/analytics-section";
import { QrSection } from "@/components/dashboard/qr-section";

export default function DashboardPage({
  searchParams,
}: {
  searchParams?: {
    url?: string;
  };
}) {
  const url = searchParams?.url;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your QR codes.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <QrSection />
        </div>
        <div className="lg:col-span-2">
          <AnalyticsSection />
        </div>
      </div>
    </div>
  );
}
