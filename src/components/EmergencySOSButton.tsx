import { CheckCircle2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmergencySOSButtonProps {
  label: string;
  activeLabel?: string;
  isActive?: boolean;
  onClick: () => void;
  size?: 'sos' | 'default';
}

/**
 * Primary high-Fitts-Law emergency activation button.
 * Reserves #B6473D emergency red for initiation and transitions cleanly
 * to a high-contrast confirmed state when active in the prototype.
 */
export function EmergencySOSButton({
  label,
  activeLabel,
  isActive = false,
  onClick,
  size = 'sos',
}: EmergencySOSButtonProps) {
  return (
    <Button
      type="button"
      variant={isActive ? 'confirmed' : 'emergency'}
      size={size}
      onClick={onClick}
      disabled={isActive}
      aria-disabled={isActive}
    >
      {isActive ? (
        <CheckCircle2 size={22} aria-hidden="true" />
      ) : (
        <Phone size={22} aria-hidden="true" />
      )}
      <span>{isActive && activeLabel ? activeLabel : label}</span>
    </Button>
  );
}
