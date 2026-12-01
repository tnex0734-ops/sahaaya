import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PersistentBottomActionsProps {
  backLabel: string;
  nextLabel?: string;
  showBack: boolean;
  showNext: boolean;
  nextPrimary?: boolean;
  onBack: () => void;
  onNext?: () => void;
}

/**
 * Sticky thumb-reach bottom navigation bar (Section 13 & 15):
 * Back at bottom-left, Next at bottom-right, >=48x48 CSS px touch targets.
 */
export function PersistentBottomActions({
  backLabel,
  nextLabel = 'Next',
  showBack,
  showNext,
  nextPrimary = true,
  onBack,
  onNext,
}: PersistentBottomActionsProps) {
  if (!showBack && !showNext) {
    return null;
  }

  return (
    <nav className="bottom-actions" aria-label="Step navigation">
      {showBack ? (
        <Button type="button" variant="quiet" className="flex-1" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>{backLabel}</span>
        </Button>
      ) : (
        <div className="flex-1" aria-hidden="true" />
      )}

      {showNext && onNext ? (
        <Button
          type="button"
          variant={nextPrimary ? 'primary' : 'secondary'}
          className="flex-1"
          onClick={onNext}
        >
          <span>{nextLabel}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      ) : (
        <div className="flex-1" aria-hidden="true" />
      )}
    </nav>
  );
}
