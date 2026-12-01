import { AlertTriangle, Check, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FallDetectionSimulatorProps {
  countdownSeconds: number | null;
  onRespondOkay: () => void;
  onRespondHelp: () => void;
}

/**
 * Simulated fall-detection watch alert screen (Section 11 & 13):
 * Displays simulated fall prompt, vibrations notice, "I'm okay",
 * and "Call for help" with automatic SOS demo if unanswered.
 */
export function FallDetectionSimulator({
  countdownSeconds,
  onRespondOkay,
  onRespondHelp,
}: FallDetectionSimulatorProps) {
  return (
    <div
      role="alertdialog"
      aria-labelledby="fall-detect-title"
      className="flex flex-1 flex-col justify-between gap-2 text-center"
    >
      <div className="flex flex-col items-center gap-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B6473D] px-2.5 py-0.5 text-xs font-bold text-white">
          <AlertTriangle size={13} aria-hidden="true" />
          <span>Fall detected · Demo</span>
        </div>
        <h2 id="fall-detect-title" className="m-0 text-base font-bold text-white">
          Are you okay?
        </h2>
        <p className="m-0 text-xs text-white/85">
          {countdownSeconds !== null
            ? `Vibrating watch · Auto-calling in ${countdownSeconds}s`
            : 'Simulated watch vibration alert'}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Button type="button" variant="emergency" size="inline" onClick={onRespondHelp}>
          <PhoneCall size={16} aria-hidden="true" />
          <span>Call for help</span>
        </Button>

        <Button type="button" variant="confirmed" size="inline" onClick={onRespondOkay}>
          <Check size={16} aria-hidden="true" />
          <span>I&apos;m okay</span>
        </Button>
      </div>
    </div>
  );
}
