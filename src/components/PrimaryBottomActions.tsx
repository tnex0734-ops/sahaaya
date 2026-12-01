import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PrimaryBottomActionsProps {
  backLabel: string;
  nextLabel?: string;
  showBack: boolean;
  showNext: boolean;
  nextPrimary?: boolean;
  onBack: () => void;
  onNext?: () => void;
}

/**
 * Consistent thumb-reach bottom navigation bar:
 * Back on the bottom left, Next / Continue on the bottom right,
 * sticky within viewport safe areas and >= 48x48 CSS px touch targets.
 */
export function PrimaryBottomActions({
  backLabel,
  nextLabel = 'Next',
  showBack,
  showNext,
  nextPrimary = true,
  onBack,
  onNext,
}: PrimaryBottomActionsProps) {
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
