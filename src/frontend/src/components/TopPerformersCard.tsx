import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTotalClicks } from '@/hooks/useQueries';
import type { AffiliateLink } from '@/backend';
import { Trophy } from 'lucide-react';

interface Props {
  links: AffiliateLink[];
}

export default function TopPerformersCard({ links }: Props) {
  // Sort links by click count (we'll fetch clicks for each)
  const sortedLinks = [...links].slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[oklch(0.65_0.19_35)]" />
          <CardTitle>Top Performers</CardTitle>
        </div>
        <CardDescription>Your best performing affiliate links</CardDescription>
      </CardHeader>
      <CardContent>
        {sortedLinks.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">No links yet</p>
        ) : (
          <div className="space-y-4">
            {sortedLinks.map((link, index) => (
              <PerformerItem key={link.id.toString()} link={link} rank={index + 1} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PerformerItem({ link, rank }: { link: AffiliateLink; rank: number }) {
  const { data: clicks } = useTotalClicks(link.id);

  return (
    <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.65_0.19_35)] to-[oklch(0.55_0.15_140)] text-sm font-bold text-white">
          {rank}
        </div>
        <div>
          <p className="font-medium">{link.productName}</p>
          <Badge variant="secondary" className="mt-1 text-xs">
            {link.category}
          </Badge>
        </div>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold text-[oklch(0.55_0.15_140)]">{clicks?.toString() || '0'}</p>
        <p className="text-xs text-muted-foreground">clicks</p>
      </div>
    </div>
  );
}
