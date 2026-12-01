import { useEffect, useRef, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WearableSOSButtonProps {
  countdownSeconds: number | null;
  disabled?: boolean;
  onStartCountdown: () => void;
  onSendNow: () => void;
  onCancelCountdown: () => void;
}

/**
 * Interactive smartwatch SOS control (Section 11 & 13):
 * Supports pointer press-and-hold (simulated haptic cue -> 3s cancel countdown),
 * immediate 1-tap "Send SOS now", and single-click/keyboard activation.
 */
export function WearableSOSButton({
  countdownSeconds,
  disabled = false,
  onStartCountdown,
  onSendNow,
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
      <div className="flex w-full flex-col items-center gap-2 text-center">
        <div role="alert" className="text-sm font-bold text-white">
          Sending SOS in {countdownSeconds}s
        </div>
        <Button
          type="button"
          variant="emergency"
          size="inline"
          onClick={onSendNow}
          className="w-full"
        >
          <Phone size={16} aria-hidden="true" />
          <span>Send SOS now</span>
        </Button>
        <Button
          type="button"
          variant="primary"
          size="inline"
          onClick={onCancelCountdown}
          className="w-full border border-white/40 bg-[#263A43] text-white"
        >
          <X size={16} aria-hidden="true" />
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
        {holding ? 'Haptic buzz · Hold...' : 'Tap or hold SOS'}
      </span>
    </div>
  );
}
