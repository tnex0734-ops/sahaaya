import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  MessageSquare,
  Phone,
  RefreshCw,
  Users,
  Watch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { publicAsset } from '@/lib/assets';
import type { SharedIncidentState } from '@/types/sahaaya';

interface NetworkFallbackPanelProps {
  incident: SharedIncidentState;
  onCellularVoiceDemo: () => void;
  onCellularSmsDemo: () => void;
  onRetryConnection: () => void;
  onOpenHelperPlacard: () => void;
  onOpenWatch: () => void;
  onOpenCachedGuidance?: () => void;
}

/**
 * Transparent offline and cellular-degraded fallback actions (Section 10 & 13).
 * Never claims messages or location were transmitted when only saved locally.
 */
export function NetworkFallbackPanel({
  incident,
  onCellularVoiceDemo,
  onCellularSmsDemo,
  onRetryConnection,
  onOpenHelperPlacard,
  onOpenWatch,
  onOpenCachedGuidance,
}: NetworkFallbackPanelProps) {
  const [retryFeedback, setRetryFeedback] = useState(false);

  if (incident.phoneConnectivity === 'cellular_available') {
    return (
      <div className="flex flex-col gap-3">
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-[12px] border border-[#D9C398] bg-[#FAF4E6] p-3 text-sm text-[#20282D]"
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#8A621F]" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <strong className="font-bold">Internet unavailable. Trying another way.</strong>
            <span>
              Voice calling is fastest. SMS fallback requires active cellular coverage. Local
              offline storage alone cannot transmit text messages.
            </span>
          </div>
        </div>

        <Button type="button" variant="emergency" onClick={onCellularVoiceDemo}>
          <Phone size={18} aria-hidden="true" />
          <span>
            {incident.offlineVoiceAttempted
              ? 'Cellular 112 voice simulated (Demo)'
              : 'Simulate 112 cellular voice (Demo)'}
          </span>
        </Button>

        <Button type="button" variant="teal" onClick={onCellularSmsDemo}>
          <MessageSquare size={18} aria-hidden="true" />
          <span>
            {incident.offlineSmsAttempted
              ? '112 SMS fallback simulated via cellular (Demo)'
              : 'Simulate 112 SMS fallback (Demo)'}
          </span>
        </Button>

        <Button
          type="button"
          variant="quiet"
          onClick={() => {
            setRetryFeedback(true);
            onRetryConnection();
          }}
        >
          <RefreshCw size={18} aria-hidden="true" />
          <span>Retry data connection</span>
        </Button>

        {retryFeedback && (
          <p className="text-sm text-[#4E5B61]" role="status">
            Data network is still disabled in Demo Settings. Use cellular voice, SMS, or switch back
            to internet available.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="illustration-frame illustration-frame--contain">
        <img
          src={publicAsset('assets/illustrations/17_offline_state.webp')}
          alt="Phone screen showing no cellular or internet signal"
        />
      </div>

      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-[12px] border border-[#E6C3BF] bg-[#FBEEF0] p-3 text-sm text-[#20282D]"
      >
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#B6473D]" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <strong className="font-bold">
            We couldn&apos;t connect. Your emergency request has not been sent.
          </strong>
          <span>
            No cellular or data connection is available. Trusted contacts have not been notified.
          </span>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
        <div className="font-bold">{incident.lastKnownLandmark}</div>
        <div className="mt-0.5 text-[#4E5B61]">
          Last known time: {incident.lastKnownAt}
          {incident.savedLocallyAt ? ` · Saved locally at ${incident.savedLocallyAt}` : ''}
        </div>
      </div>

      <Button type="button" variant="emergency" onClick={onOpenHelperPlacard}>
        <Users size={18} aria-hidden="true" />
        <span>Ask someone nearby to call 112</span>
      </Button>

      <div className="rounded-[12px] border border-[#D8DEDE] bg-white p-3 text-sm text-[#20282D]">
        <strong className="block font-bold">Use another phone or landline</strong>
        <span className="mt-1 block text-[#4E5B61]">
          Ask a nearby person, shop, security desk, or police officer, or press a public-transport
          panic button if installed.
        </span>
      </div>

      <Button type="button" variant="teal" onClick={onOpenWatch}>
        <Watch size={18} aria-hidden="true" />
        <span>Try independent LTE wearable simulator</span>
      </Button>

      <Button
        type="button"
        variant="quiet"
        onClick={() => {
          setRetryFeedback(true);
          onRetryConnection();
        }}
      >
        <RefreshCw size={18} aria-hidden="true" />
        <span>Retry connection</span>
      </Button>

      {onOpenCachedGuidance && (
        <Button type="button" variant="secondary" onClick={onOpenCachedGuidance}>
          <span>Open cached emergency first aid</span>
        </Button>
      )}

      {retryFeedback && (
        <p className="text-sm text-[#4E5B61]" role="status">
          Still offline. Request stays saved locally (Not sent). Change connectivity in Demo
          Settings to recover.
        </p>
      )}
    </div>
  );
}
