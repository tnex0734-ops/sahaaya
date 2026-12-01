import { AlertTriangle, CheckCircle2, Radio, ShieldAlert, Watch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { EmergencySimulationState, WearableChannelMode } from '@/types/sahaaya';

interface WearableConnectionStatusProps {
  simulation: EmergencySimulationState;
  onActivateWearable: (channel: Exclude<WearableChannelMode, 'none'>) => void;
}

/**
 * State C: Wearable & IoT connectivity status and trigger demo.
 * Clearly separates independent cellular/gateway devices from Bluetooth-only
 * accessories that depend on a working gateway.
 */
export function WearableConnectionStatus({
  simulation,
  onActivateWearable,
}: WearableConnectionStatusProps) {
  const ch = simulation.wearableChannel;

  return (
    <section className="screen-section" aria-labelledby="wearable-heading">
      <div>
        <h1 id="wearable-heading" className="screen-heading">
          Wearable &amp; IoT emergency options
        </h1>
        <p className="screen-body mt-2">
          Only devices with their own cellular or standalone gateway connection can reach emergency
          services when this phone is offline.
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3">
        <strong className="text-sm font-bold text-[#20282D]">
          Cellular smartwatch (eSIM / independent)
        </strong>
        <p className="m-0 text-sm text-[#4E5B61]">
          Can trigger an independent 112 call or alert even without this phone.
        </p>
        <Button
          type="button"
          variant="primary"
          onClick={() => onActivateWearable('cellular_watch')}
        >
          <Watch size={18} aria-hidden="true" />
          <span>Simulate cellular watch 112 (Demo)</span>
        </Button>
      </div>

      <div className="flex flex-col gap-2 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3">
        <strong className="text-sm font-bold text-[#20282D]">
          Supported independent emergency / ERSS button
        </strong>
        <p className="m-0 text-sm text-[#4E5B61]">
          Public-transport panic buttons or dedicated LPWAN/cellular beacons transmit via their own
          emergency gateway.
        </p>
        <Button
          type="button"
          variant="teal"
          onClick={() => onActivateWearable('standalone_button')}
        >
          <Radio size={18} aria-hidden="true" />
          <span>Simulate standalone IoT alert (Demo)</span>
        </Button>
      </div>

      <div className="flex flex-col gap-2 rounded-[12px] border border-[#D8DEDE] bg-white p-3">
        <strong className="text-sm font-bold text-[#20282D]">
          Bluetooth-only wearable or fitness band
        </strong>
        <div
          role="note"
          className="flex items-start gap-2 rounded-[10px] border border-[#D9C398] bg-[#FAF4E6] p-2.5 text-sm text-[#20282D]"
        >
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#8A621F]" aria-hidden="true" />
          <span>
            Bluetooth alone does not provide internet or cellular connectivity. It requires a
            working phone or gateway to send a remote alert.
          </span>
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={() => onActivateWearable('bluetooth_only')}
        >
          <ShieldAlert size={18} aria-hidden="true" />
          <span>Check Bluetooth-only behaviour (Demo)</span>
        </Button>
      </div>

      {ch === 'bluetooth_only' && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-[12px] border border-[#E6C3BF] bg-[#FBEEF0] p-3 text-sm font-medium text-[#20282D]"
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#B6473D]" aria-hidden="true" />
          <span>
            Not sent: Bluetooth-only wearable could not reach 112 without an online phone or active
            gateway.
          </span>
        </div>
      )}

      {(ch === 'cellular_watch' || ch === 'standalone_button') && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-[12px] border border-[#BBD2C8] bg-[#E9F2EE] p-3 text-sm font-medium text-[#20282D]"
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#356B57]" aria-hidden="true" />
          <span>
            {ch === 'cellular_watch'
              ? 'Cellular smartwatch demo 112 alert active in the top status capsule.'
              : 'Standalone IoT emergency beacon demo active in the top status capsule.'}
          </span>
        </div>
      )}
    </section>
  );
}
