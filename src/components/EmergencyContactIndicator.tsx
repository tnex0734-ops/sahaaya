import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'motion/react';
import type { ContactNotificationStatus, SharedIncidentState } from '@/types/sahaaya';

interface EmergencyContactIndicatorProps {
  incident: SharedIncidentState;
  onOpenSheet: () => void;
}

function getTransientLabel(status: ContactNotificationStatus, count: number): string | null {
  if (count === 0) return null;
  const plural = count === 1 ? 'contact' : 'contacts';
  switch (status) {
    case 'sending':
      return `Sending to ${count} ${plural}...`;
    case 'sent_demo':
    case 'delivered_demo':
    case 'acknowledged_demo':
      return `Location sent to ${count} ${plural} · Demo`;
    case 'failed':
      return 'Contact alert failed · Not sent';
    default:
      return null;
  }
}

/**
 * Right-side circular emergency-contact notification indicator (Section 08).
 * Anchored inside the phone viewport edge, never expands itself, shows a brief
 * status label on notification transitions, and opens ContactStatusSheet on tap.
 */
export function EmergencyContactIndicator({
  incident,
  onOpenSheet,
}: EmergencyContactIndicatorProps) {
  const count = incident.contactRecords.length;
  const shouldShow = incident.incidentStatus !== 'idle' && count > 0;
  const [showTransientChip, setShowTransientChip] = useState(false);

  useEffect(() => {
    if (!shouldShow || incident.contactStatus === 'idle') {
      setShowTransientChip(false);
      return;
    }
    if (incident.contactStatus === 'sent_demo' || incident.contactStatus === 'failed') {
      setShowTransientChip(true);
      const id = window.setTimeout(() => setShowTransientChip(false), 3500);
      return () => window.clearTimeout(id);
    }
  }, [incident.contactStatus, shouldShow]);

  if (!shouldShow) {
    return null;
  }

  const isFailed = incident.contactStatus === 'failed';
  const isConfirmed =
    incident.contactStatus === 'delivered_demo' || incident.contactStatus === 'acknowledged_demo';
  const transientLabel = showTransientChip
    ? getTransientLabel(incident.contactStatus, count)
    : null;

  const circleBg = isFailed
    ? 'bg-[#B6473D] hover:bg-[#94352D]'
    : isConfirmed
      ? 'bg-[#356B57] hover:bg-[#285343]'
      : 'bg-[#263A43] hover:bg-[#1B2A31]';

  const plural = count === 1 ? 'contact' : 'contacts';
  const statusText = isFailed
    ? `${count} ${plural}: notification failed`
    : incident.contactStatus === 'acknowledged_demo'
      ? `${count} ${plural}: contact acknowledged demo location`
      : incident.contactStatus === 'delivered_demo'
        ? `${count} ${plural}: location delivered demo`
        : incident.contactStatus === 'sent_demo'
          ? `${count} ${plural}: location sent demo`
          : `${count} ${plural}: sending location`;

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="flex min-w-0 flex-1 items-center justify-end gap-1.5"
    >
      {transientLabel && (
        <span
          role="status"
          className="min-w-0 max-w-[174px] rounded-[10px] border border-[#D8DEDE] bg-[#182328] px-2.5 py-1 text-right text-xs font-semibold leading-[14px] text-white"
        >
          {transientLabel}
        </span>
      )}

      <button
        type="button"
        data-testid="emergency-contact-indicator"
        onClick={onOpenSheet}
        aria-label={`${statusText}. Open contact delivery status.`}
        className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white text-white shadow-sm transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43] ${circleBg}`}
      >
        <Users size={20} aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-white bg-[#20282D] px-1 text-xs font-bold leading-none text-white"
        >
          {count}
        </span>
      </button>
    </motion.div>
  );
}
