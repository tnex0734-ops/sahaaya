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
import type { EmergencySimulationState } from '@/types/sahaaya';

interface NetworkFallbackPanelProps {
  simulation: EmergencySimulationState;
  onOfflineVoiceDemo: () => void;
  onOfflineSmsDemo: () => void;
  onRetryConnection: () => void;
  onOpenHelperPlacard: () => void;
  onOpenWearable: () => void;
  onOpenCachedGuidance?: () => void;
}

/**
 * Transparent offline and cellular-degraded fallback actions (Phase 8).
 * Never claims messages or location were transmitted when only saved locally.
 */
export function NetworkFallbackPanel({
  simulation,
  onOfflineVoiceDemo,
  onOfflineSmsDemo,
  onRetryConnection,
  onOpenHelperPlacard,
  onOpenWearable,
  onOpenCachedGuidance,
}: NetworkFallbackPanelProps) {
  const [retryFeedback, setRetryFeedback] = useState(false);

  if (simulation.networkMode === 'cellular_only') {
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
              Voice call is fastest. SMS fallback requires cellular service. Local offline storage
              alone cannot transmit text messages.
            </span>
          </div>
        </div>

        <Button type="button" variant="emergency" onClick={onOfflineVoiceDemo}>
          <Phone size={18} aria-hidden="true" />
          <span>
            {simulation.offlineVoiceAttempted
              ? 'Cellular 112 voice simulated (Demo)'
              : 'Simulate 112 cellular voice (Demo)'}
          </span>
        </Button>

        <Button type="button" variant="teal" onClick={onOfflineSmsDemo}>
          <MessageSquare size={18} aria-hidden="true" />
          <span>
            {simulation.offlineSmsAttempted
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
            Internet is still off in Demo Setup. Switch back to normal network or continue via
            cellular voice.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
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
            No signal is available on this phone. Contacts and emergency services have not been
            notified.
          </span>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
        <div className="font-bold">{simulation.lastKnownLandmark}</div>
        <div className="mt-0.5 text-[#4E5B61]">
          Last known time: {simulation.lastKnownAt}
          {simulation.savedLocallyAt ? ` · Saved locally at ${simulation.savedLocallyAt}` : ''}
        </div>
      </div>

      <Button type="button" variant="emergency" onClick={onOpenHelperPlacard}>
        <Users size={18} aria-hidden="true" />
        <span>Ask someone nearby to call 112</span>
      </Button>

      <div className="rounded-[12px] border border-[#D8DEDE] bg-white p-3 text-sm text-[#20282D]">
        <strong className="block font-bold">Use another phone or landline</strong>
        <span className="mt-1 block text-[#4E5B61]">
          Ask a nearby person, shop, security desk, or police officer, or use a public-transport
          panic button if present.
        </span>
      </div>

      <Button type="button" variant="teal" onClick={onOpenWearable}>
        <Watch size={18} aria-hidden="true" />
        <span>Use connected wearable / IoT</span>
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
        <span>Retry when a connection becomes available</span>
      </Button>

      {onOpenCachedGuidance && (
        <Button type="button" variant="secondary" onClick={onOpenCachedGuidance}>
          <span>Open cached first-aid guide</span>
        </Button>
      )}

      {retryFeedback && (
        <p className="text-sm text-[#4E5B61]" role="status">
          Still no signal. Incident stays saved locally (Not sent). Change network mode in Demo
          Setup to test online recovery.
        </p>
      )}
    </div>
  );
}
