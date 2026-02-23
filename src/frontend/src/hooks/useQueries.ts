import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { AffiliateLink } from '@/backend';

// Fetch all affiliate links
export function useAffiliateLinks() {
  const { actor, isFetching } = useActor();

  return useQuery<AffiliateLink[]>({
    queryKey: ['affiliateLinks'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

// Add new affiliate link
export function useAddAffiliateLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      productName: string;
      asin: string;
      url: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addAffiliateLink(data.productName, data.asin, data.url, data.category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateLinks'] });
    },
  });
}

// Delete affiliate link
export function useDeleteAffiliateLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteAffiliateLink(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateLinks'] });
      queryClient.invalidateQueries({ queryKey: ['totalClicks'] });
    },
  });
}

// Track click
export function useTrackClick() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { linkId: bigint; userAgent: string; referrer: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.trackClick(data.linkId, data.userAgent, data.referrer);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['totalClicks'] });
    },
  });
}

// Get total clicks for a link
export function useTotalClicks(linkId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['totalClicks', linkId.toString()],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalClicks(linkId);
    },
    enabled: !!actor && !isFetching,
  });
}
