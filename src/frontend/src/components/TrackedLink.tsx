import { useTrackClick } from '@/hooks/useQueries';
import { ExternalLink } from 'lucide-react';

interface Props {
  linkId: bigint;
  url: string;
  children: React.ReactNode;
}

export default function TrackedLink({ linkId, url, children }: Props) {
  const trackClickMutation = useTrackClick();

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();

    const userAgent = navigator.userAgent;
    const referrer = document.referrer || 'direct';

    // Track click with timeout fallback
    const trackPromise = trackClickMutation.mutateAsync({ linkId, userAgent, referrer });
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 500));

    try {
      await Promise.race([trackPromise, timeoutPromise]);
    } catch (error) {
      // Continue with redirect even if tracking fails
      console.error('Click tracking failed:', error);
    }

    // Redirect to affiliate URL
    window.location.href = url;
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-1 text-left font-medium text-[oklch(0.55_0.15_140)] hover:text-[oklch(0.45_0.15_140)] hover:underline"
    >
      {children}
      <ExternalLink className="h-3 w-3" />
    </button>
  );
}
