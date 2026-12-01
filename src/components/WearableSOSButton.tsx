import { useEffect, useRef, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WearableSOSButtonProps {
  countdownSeconds: number | null;
  disabled?: boolean;
  onStartCountdown: () => void;
  onCancelCountdown: () => void;
}

/**
 * Interactive smartwatch SOS control (Section 11 & 13):
 * Supports pointer press-and-hold (simulated haptic cue -> 3s cancel countdown)
 * plus a single-click/keyboard trigger for motor and switch accessibility.
 */
export function WearableSOSButton({
  countdownSeconds,
  disabled = false,
  onStartCountdown,
  onCancelCountdown,
}: WearableSOSButtonProps) {
  const [holding, setHolding] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  const clearHold = () => {
    setHolding(false);
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => () => clearHold(), []);

  if (countdownSeconds !== null) {
    return (
      <div className="flex flex-col items-center gap-2.5 text-center">
        <div role="alert" className="text-sm font-bold text-white">
          Sending SOS in {countdownSeconds}s
        </div>
        <Button
          type="button"
          variant="primary"
          size="default"
          onClick={onCancelCountdown}
          className="border border-white/40 bg-[#263A43] text-white"
        >
          <X size={18} aria-hidden="true" />
          <span>Cancel SOS</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        disabled={disabled}
        onPointerDown={() => {
          if (disabled) return;
          setHolding(true);
          holdTimerRef.current = window.setTimeout(() => {
            clearHold();
            onStartCountdown();
          }, 550);
        }}
        onPointerUp={() => {
          if (holding) clearHold();
        }}
        onPointerLeave={clearHold}
        onPointerCancel={clearHold}
        onClick={() => {
          // Allow single tap/Enter activation alongside press-and-hold for WCAG 2.2 AA switch accessibility
          if (!disabled && countdownSeconds === null) {
            onStartCountdown();
          }
        }}
        aria-label="Hold or activate SOS on watch"
        className={`flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-white/80 font-bold text-white transition-transform duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white ${
          holding ? 'scale-95 bg-[#94352D]' : 'bg-[#B6473D] hover:bg-[#94352D]'
        }`}
      >
        <Phone size={22} aria-hidden="true" />
        <span className="mt-1 text-base leading-none">SOS</span>
      </button>
      <span className="text-xs font-medium text-white/85">
        {holding ? 'Haptic buzz · Hold...' : 'Hold or tap for 3s countdown'}
      </span>
    </div>
  );
}
