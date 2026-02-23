import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import AddAffiliateLinkForm from '@/components/AddAffiliateLinkForm';
import AffiliateLinksTable from '@/components/AffiliateLinksTable';
import { useAffiliateLinks } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const [showForm, setShowForm] = useState(false);
  const { data: links, isLoading } = useAffiliateLinks();

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[oklch(0.65_0.19_35)] to-[oklch(0.55_0.15_140)] p-8 text-white shadow-xl">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight">Welcome to RatKill</h2>
          <p className="mt-2 text-lg text-white/90">
            Track and manage your Amazon affiliate links with ease
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="rounded-lg bg-white/20 px-4 py-2 backdrop-blur-sm">
              <p className="text-sm font-medium">Total Links</p>
              <p className="text-2xl font-bold">{links?.length || 0}</p>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
          <img
            src="/assets/generated/hero-banner.dim_1200x400.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Add Link Form */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Add New Affiliate Link</CardTitle>
              <CardDescription>Create a new tracked affiliate link for your products</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowForm(!showForm)}
              className="gap-2"
            >
              {showForm ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Hide Form
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Add Link
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        {showForm && (
          <CardContent>
            <AddAffiliateLinkForm onSuccess={() => setShowForm(false)} />
          </CardContent>
        )}
      </Card>

      {/* Links Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your Affiliate Links</CardTitle>
          <CardDescription>Manage and track all your Amazon affiliate links</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <AffiliateLinksTable links={links || []} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
