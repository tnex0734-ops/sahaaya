import { AlertCircle, CheckCircle2, Clock, Send, ShieldCheck } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { ContactNotificationStatus, SharedIncidentState } from '@/types/sahaaya';

interface ContactStatusSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  incident: SharedIncidentState;
}

const STATUS_DISPLAY: Record<ContactNotificationStatus, { label: string; style: string }> = {
  idle: { label: 'Not started', style: 'text-[#4E5B61] bg-[#F3F4F2] border-[#D8DEDE]' },
  sending: { label: 'Sending · Demo', style: 'text-[#263A43] bg-[#E9ECEB] border-[#6F7D83]' },
  sent_demo: { label: 'Sent · Demo', style: 'text-[#263A43] bg-[#E9ECEB] border-[#365D73]' },
  delivered_demo: {
    label: 'Delivered · Demo',
    style: 'text-[#20282D] bg-[#E9F2EE] border-[#356B57]',
  },
  acknowledged_demo: {
    label: 'Acknowledged · Demo',
    style: 'text-[#20282D] bg-[#E9F2EE] border-[#356B57]',
  },
  failed: {
    label: 'Failed · Not sent',
    style: 'text-[#94352D] bg-[#FBEEF0] border-[#B6473D]',
  },
};

function renderContactStatusIcon(status: ContactNotificationStatus) {
  switch (status) {
    case 'failed':
      return <AlertCircle size={15} className="text-[#B6473D]" aria-hidden="true" />;
    case 'acknowledged_demo':
      return <ShieldCheck size={15} className="text-[#356B57]" aria-hidden="true" />;
    case 'delivered_demo':
      return <CheckCircle2 size={15} className="text-[#356B57]" aria-hidden="true" />;
    case 'sent_demo':
      return <Send size={15} className="text-[#365D73]" aria-hidden="true" />;
    default:
      return <Clock size={15} className="text-[#4E5B61]" aria-hidden="true" />;
  }
}

/**
 * Accessible contact-delivery sheet (Section 08):
 * Distinctly separates Sending, Sent, Delivered, Acknowledged, and Failed states
 * with explicit simulated DEMO identification.
 */
export function ContactStatusSheet({ open, onOpenChange, incident }: ContactStatusSheetProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel="Close contact status">
        <DialogHeader>
          <DialogTitle>Emergency contact status (Demo)</DialogTitle>
          <DialogDescription>
            Simulated contact delivery tracking. Real SMS or live location sharing is not sent from
            this prototype.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
          <div className="font-bold">Location status</div>
          <div className="mt-0.5 text-[#4E5B61]">
            {incident.locationSharedDemo && incident.locationSharedAt
              ? `${incident.lastKnownLandmark} · Updated ${incident.locationSharedAt} (Demo)`
              : incident.contactStatus === 'failed'
                ? `Not transmitted · Last known: ${incident.lastKnownLandmark} (${incident.lastKnownAt})`
                : `Preparing location share · ${incident.lastKnownLandmark}`}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {incident.contactRecords.map((rec) => {
            const meta = STATUS_DISPLAY[rec.status];
            return (
              <div
                key={rec.contactId}
                className="flex flex-col gap-1.5 rounded-[12px] border border-[#D8DEDE] bg-white p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate font-bold text-[#20282D]">{rec.name}</div>
                    <div className="text-xs text-[#4E5B61]">{rec.phone}</div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${meta.style}`}
                  >
                    {renderContactStatusIcon(rec.status)}
                    <span>{meta.label}</span>
                  </span>
                </div>

                <div className="text-xs text-[#4E5B61]">
                  {rec.status === 'failed'
                    ? 'Message failed to leave device. No network connectivity.'
                    : rec.acknowledgedAt
                      ? `Delivered ${rec.deliveredAt ?? rec.updatedAt} · Acknowledged ${rec.acknowledgedAt}`
                      : rec.deliveredAt
                        ? `Delivery confirmed at ${rec.deliveredAt}`
                        : rec.updatedAt
                          ? `Last status update: ${rec.updatedAt}`
                          : 'Waiting'}
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
