import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTotalClicks } from '@/hooks/useQueries';
import type { AffiliateLink } from '@/backend';

interface Props {
  links: AffiliateLink[];
}

export default function ClicksChart({ links }: Props) {
  const chartData = links.map((link) => ({
    name: link.productName.length > 20 ? link.productName.substring(0, 20) + '...' : link.productName,
    linkId: link.id,
  }));

  if (links.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="name"
          className="text-xs"
          tick={{ fill: 'oklch(var(--muted-foreground))' }}
        />
        <YAxis className="text-xs" tick={{ fill: 'oklch(var(--muted-foreground))' }} />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ fill: 'oklch(var(--muted) / 0.5)' }}
        />
        <Bar dataKey="clicks" fill="oklch(0.65 0.19 35)" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function CustomTooltip({ active, payload }: any) {
  const linkId = payload?.[0]?.payload?.linkId;
  const { data: clicks } = useTotalClicks(linkId);

  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg">
        <p className="font-medium">{payload[0].payload.name}</p>
        <p className="text-sm text-muted-foreground">
          Clicks: <span className="font-semibold text-foreground">{clicks?.toString() || '0'}</span>
        </p>
      </div>
    );
  }

  return null;
}
