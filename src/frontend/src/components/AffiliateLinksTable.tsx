import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Trash2, ExternalLink } from 'lucide-react';
import { useDeleteAffiliateLink, useTotalClicks } from '@/hooks/useQueries';
import { toast } from 'sonner';
import type { AffiliateLink } from '@/backend';
import TrackedLink from './TrackedLink';

interface Props {
  links: AffiliateLink[];
}

export default function AffiliateLinksTable({ links }: Props) {
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const deleteMutation = useDeleteAffiliateLink();

  const handleDelete = async () => {
    if (deleteId === null) return;

    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success('Link deleted successfully');
      setDeleteId(null);
    } catch (error) {
      toast.error('Failed to delete link');
    }
  };

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ExternalLink className="h-12 w-12 text-muted-foreground/50" />
        <h3 className="mt-4 text-lg font-semibold">No affiliate links yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Add your first affiliate link to start tracking clicks
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead>ASIN</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-center">Total Clicks</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {links.map((link) => (
              <TableRow key={link.id.toString()}>
                <TableCell className="font-medium">
                  <TrackedLink linkId={link.id} url={link.url}>
                    {link.productName}
                  </TrackedLink>
                </TableCell>
                <TableCell>
                  <code className="rounded bg-muted px-2 py-1 text-xs">{link.asin}</code>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{link.category}</Badge>
                </TableCell>
                <TableCell className="text-center">
                  <ClickCount linkId={link.id} />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteId(link.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this affiliate link and all associated click data. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function ClickCount({ linkId }: { linkId: bigint }) {
  const { data: clicks, isLoading } = useTotalClicks(linkId);

  if (isLoading) {
    return <span className="text-muted-foreground">...</span>;
  }

  return <span className="font-semibold">{clicks?.toString() || '0'}</span>;
}
