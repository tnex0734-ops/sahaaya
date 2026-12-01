import { Ambulance, CheckCircle2, Inbox, MapPin, Phone, PhoneCall, WifiOff } from 'lucide-react';
import { motion } from 'motion/react';
import { Progress } from '@/components/ui/progress';
import type { EmergencyIncidentStatus, SharedIncidentState } from '@/types/sahaaya';

interface EmergencyStatusCapsuleProps {
  incident: SharedIncidentState;
}

interface CapsuleDisplay {
  label: string;
  progress: number;
  iconKey: string;
}

function getCapsuleDisplay(incident: SharedIncidentState): CapsuleDisplay {
  const { incidentStatus, locationSharedDemo, phoneConnectivity, offlineVoiceAttempted } = incident;

  if (incidentStatus === 'created') {
    if (phoneConnectivity === 'cellular_available') {
      return {
        label: offlineVoiceAttempted ? 'Cellular 112 · Demo' : 'Cellular ready · Demo',
        progress: offlineVoiceAttempted ? 35 : 15,
        iconKey: 'cellular',
      };
    }
    return { label: 'Not sent · No signal', progress: 0, iconKey: 'offline' };
  }

  switch (incidentStatus) {
    case 'calling':
      return { label: 'Calling 112', progress: 17, iconKey: 'calling' };
    case 'connected_demo':
      return { label: 'Connected · Demo', progress: 33, iconKey: 'connected' };
    case 'request_received_demo':
      return locationSharedDemo
        ? { label: 'Location shared · Demo', progress: 67, iconKey: 'location' }
        : { label: 'Request received · Demo', progress: 50, iconKey: 'received' };
    case 'responder_assigned_demo':
      return { label: 'Help assigned · Demo', progress: 83, iconKey: 'assigned' };
    case 'responder_en_route_demo':
      return { label: 'Responder on the way · Demo', progress: 100, iconKey: 'en_route' };
    case 'arrived_demo':
      return { label: 'Responder arrived · Demo', progress: 100, iconKey: 'en_route' };
    case 'resolved':
      return { label: 'Demo complete', progress: 100, iconKey: 'assigned' };
    default:
      return { label: 'Calling 112', progress: 17, iconKey: 'calling' };
  }
}

function renderStatusIcon(iconKey: string, status: EmergencyIncidentStatus) {
  if (iconKey === 'offline') return <WifiOff size={16} aria-hidden="true" />;
  if (iconKey === 'cellular' || iconKey === 'connected') {
    return <PhoneCall size={16} aria-hidden="true" />;
  }
  if (iconKey === 'received') return <Inbox size={16} aria-hidden="true" />;
  if (iconKey === 'location') return <MapPin size={16} aria-hidden="true" />;
  if (iconKey === 'assigned') return <CheckCircle2 size={16} aria-hidden="true" />;
  if (iconKey === 'en_route') return <Ambulance size={16} aria-hidden="true" />;
  if (status === 'calling') return <Phone size={16} aria-hidden="true" />;
  return <Phone size={16} aria-hidden="true" />;
}

/**
 * Fixed-size non-expanding top status capsule (Section 07).
 * Outer height (48px), width, and vertical placement never expand or shift layout.
 */
export function EmergencyStatusCapsule({ incident }: EmergencyStatusCapsuleProps) {
  if (incident.incidentStatus === 'idle') {
    return null;
  }

  const display = getCapsuleDisplay(incident);
  const isOffline = display.iconKey === 'offline';
  const isCellular = display.iconKey === 'cellular';
  const isConfirmed =
    incident.incidentStatus === 'responder_en_route_demo' ||
    incident.incidentStatus === 'arrived_demo' ||
    incident.incidentStatus === 'resolved';

  const surfaceClass = isOffline ? 'bg-[#B6473D]' : isCellular ? 'bg-[#6D4B14]' : 'bg-[#182328]';
  const iconBgClass = isOffline
    ? 'bg-[#7A231C]'
    : isCellular
      ? 'bg-[#422E0B]'
      : isConfirmed
        ? 'bg-[#356B57]'
        : 'bg-[#4A6B68]';
  const tagBgClass = isOffline ? 'bg-[#7A231C]' : isCellular ? 'bg-[#422E0B]' : 'bg-[#263A43]';

  return (
    <section
      aria-label="Emergency status bar"
      className="sticky top-0 z-40 border-b border-[#D8DEDE] bg-white px-3 py-2"
    >
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {isOffline
          ? 'Demo offline status: Not sent. No network connection.'
          : `Demo emergency status: ${display.label}.`}
      </div>

      <div
        data-testid="emergency-status-capsule"
        className={`flex h-12 min-h-12 max-h-12 w-full items-center gap-2 rounded-full px-2.5 text-white ${surfaceClass}`}
      >
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${iconBgClass}`}
        >
          <motion.span
            key={display.iconKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="inline-flex items-center justify-center"
          >
            {renderStatusIcon(display.iconKey, incident.incidentStatus)}
          </motion.span>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <motion.p
            key={display.label}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="m-0 truncate whitespace-nowrap text-[0.8125rem] font-bold leading-tight text-white"
          >
            {display.label}
          </motion.p>
        </div>

        <div className="hidden w-6 shrink-0 min-[390px]:block" aria-hidden="true">
          <Progress
            value={display.progress}
            className="h-1 bg-white/25"
            indicatorClassName="bg-white"
          />
        </div>

        <span
          className={`shrink-0 rounded-full border border-white/30 px-2 py-0.5 text-xs font-bold tracking-wide text-white ${tagBgClass}`}
        >
          DEMO
        </span>
      </div>
    </section>
  );
}
