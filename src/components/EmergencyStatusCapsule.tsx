import { Ambulance, CheckCircle2, MapPin, Phone, PhoneCall, WifiOff } from 'lucide-react';
import { motion } from 'motion/react';
import { Progress } from '@/components/ui/progress';
import type { EmergencyCallState, EmergencySimulationState } from '@/types/sahaaya';

interface EmergencyStatusCapsuleProps {
  simulation: EmergencySimulationState;
}

const CAPSULE_META: Record<
  Exclude<EmergencyCallState, 'idle'>,
  { label: string; progress: number }
> = {
  dialing: { label: 'Calling 112', progress: 20 },
  connected_demo: { label: 'Connected · Demo', progress: 40 },
  location_shared_demo: { label: 'Location shared · Demo', progress: 60 },
  responder_assigned_demo: { label: 'Help assigned · Demo', progress: 80 },
  responder_en_route_demo: { label: 'Help on the way · Demo', progress: 100 },
};

function renderStatusIcon(
  state: Exclude<EmergencyCallState, 'idle'>,
  networkMode: EmergencySimulationState['networkMode'],
) {
  if (networkMode === 'no_signal') {
    return <WifiOff size={16} aria-hidden="true" />;
  }
  if (networkMode === 'cellular_only') {
    return <PhoneCall size={16} aria-hidden="true" />;
  }

  switch (state) {
    case 'dialing':
      return <Phone size={16} aria-hidden="true" />;
    case 'connected_demo':
      return <PhoneCall size={16} aria-hidden="true" />;
    case 'location_shared_demo':
      return <MapPin size={16} aria-hidden="true" />;
    case 'responder_assigned_demo':
      return <CheckCircle2 size={16} aria-hidden="true" />;
    case 'responder_en_route_demo':
      return <Ambulance size={16} aria-hidden="true" />;
  }
}

/**
 * Fixed-height, non-expanding top status capsule (Phase 6).
 * Outer height (48px) and layout footprint remain constant across all states.
 * Only internal icon, text, and progress crossfade smoothly (~180ms).
 */
export function EmergencyStatusCapsule({ simulation }: EmergencyStatusCapsuleProps) {
  if (simulation.callState === 'idle') {
    return null;
  }

  const meta = CAPSULE_META[simulation.callState];
  const isNoSignal = simulation.networkMode === 'no_signal';
  const isCellularOnly = simulation.networkMode === 'cellular_only';

  let statusText = simulation.customLabel ?? meta.label;
  let progressValue = meta.progress;

  if (isNoSignal) {
    statusText = 'Not sent · No signal';
    progressValue = 0;
  } else if (isCellularOnly) {
    statusText = simulation.offlineVoiceAttempted ? 'Cellular 112 · Demo' : 'Cellular ready · Demo';
    progressValue = simulation.offlineVoiceAttempted ? 40 : 15;
  }

  const surfaceClass = isNoSignal
    ? 'bg-[#B6473D]'
    : isCellularOnly
      ? 'bg-[#6D4B14]'
      : 'bg-[#182328]';

  const iconBgClass = isNoSignal
    ? 'bg-[#7A231C]'
    : isCellularOnly
      ? 'bg-[#422E0B]'
      : simulation.callState === 'responder_en_route_demo'
        ? 'bg-[#356B57]'
        : 'bg-[#4A6B68]';

  const demoTagClass = isNoSignal
    ? 'bg-[#7A231C]'
    : isCellularOnly
      ? 'bg-[#422E0B]'
      : 'bg-[#263A43]';

  const announcement = isNoSignal
    ? 'Demo offline status: Not sent. No network signal.'
    : `Demo emergency status: ${statusText}.`;

  const transitionKey = `${simulation.networkMode}-${simulation.callState}-${statusText}`;

  return (
    <section
      aria-label="Emergency simulation status"
      className="sticky top-0 z-40 bg-white px-3 pt-2 pb-2 border-b border-[#D8DEDE]"
    >
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div
        data-testid="emergency-status-capsule"
        className={`flex h-12 min-h-12 max-h-12 w-full items-center gap-2 rounded-full px-2.5 text-white ${surfaceClass}`}
      >
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${iconBgClass}`}
        >
          <motion.span
            key={`icon-${transitionKey}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="inline-flex items-center justify-center"
          >
            {renderStatusIcon(simulation.callState, simulation.networkMode)}
          </motion.span>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <motion.p
            key={`label-${transitionKey}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="m-0 truncate whitespace-nowrap text-[0.875rem] font-bold leading-tight text-white"
          >
            {statusText}
          </motion.p>
        </div>

        <div className="hidden w-7 shrink-0 min-[360px]:block" aria-hidden="true">
          <Progress
            value={progressValue}
            className="h-1 bg-white/25"
            indicatorClassName="bg-white"
          />
        </div>

        <span
          className={`shrink-0 rounded-full border border-white/30 px-2 py-0.5 text-xs font-bold tracking-wide text-white ${demoTagClass}`}
        >
          DEMO
        </span>
      </div>
    </section>
  );
}
