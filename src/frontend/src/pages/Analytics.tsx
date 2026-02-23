import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAffiliateLinks } from '@/hooks/useQueries';
import ClicksChart from '@/components/ClicksChart';
import TopPerformersCard from '@/components/TopPerformersCard';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart3 } from 'lucide-react';

export default function Analytics() {
  const { data: links, isLoading } = useAffiliateLinks();

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-48 w-full" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Analytics Header */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.65_0.19_35)] to-[oklch(0.55_0.15_140)] shadow-lg">
          <BarChart3 className="h-8 w-8 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Track performance and insights for your affiliate links</p>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Clicks Chart */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Click Performance</CardTitle>
            <CardDescription>Total clicks per affiliate link</CardDescription>
          </CardHeader>
          <CardContent>
            <ClicksChart links={links || []} />
          </CardContent>
        </Card>

        {/* Top Performers */}
        <TopPerformersCard links={links || []} />

        {/* Analytics Graphic */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>Monitor your affiliate marketing success</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-8">
            <img
              src="/assets/generated/analytics-graphic.dim_256x256.png"
              alt="Analytics"
              className="h-48 w-48 object-contain opacity-80"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
