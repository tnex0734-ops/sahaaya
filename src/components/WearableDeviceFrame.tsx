import {
  Activity,
  ArrowLeft,
  Battery,
  Bluetooth,
  CheckCircle2,
  Phone,
  RotateCcw,
  Signal,
  WifiOff,
} from 'lucide-react';
import { FallDetectionSimulator } from '@/components/FallDetectionSimulator';
import { WearableSOSButton } from '@/components/WearableSOSButton';
import { Button } from '@/components/ui/button';
import type { PhoneConnectivity, SharedIncidentState, WatchConnectivity } from '@/types/sahaaya';

interface WearableDeviceFrameProps {
  incident: SharedIncidentState;
  phoneConnectivity: PhoneConnectivity;
  watchConnectivity: WatchConnectivity;
  onStartCountdown: () => void;
  onSendSosNow: () => void;
  onCancelCountdown: () => void;
  onResetWatchSos: () => void;
  onTriggerFallDemo: () => void;
  onRespondFallOkay: () => void;
  onRespondFallHelp: () => void;
  onChangeWatchConnectivity: (mode: WatchConnectivity) => void;
  onBackToPhone: () => void;
}

function getWatchConnectionLabel(watchConnectivity: WatchConnectivity, phoneOnline: boolean) {
  if (watchConnectivity === 'offline') return 'Offline';
  if (watchConnectivity === 'independent_lte') return 'LTE Active';
  return phoneOnline ? 'BT Relay (Phone online)' : 'BT Relay (Phone offline)';
}

function getWatchStatusText(incident: SharedIncidentState): string {
  switch (incident.incidentStatus) {
    case 'created':
      return incident.lastErrorReason ?? 'Not sent · No gateway';
    case 'calling':
      return 'Calling 112 · Demo';
    case 'connected_demo':
      return 'Connected · Demo';
    case 'request_received_demo':
      return incident.locationSharedDemo ? 'Location shared · Demo' : 'Request received · Demo';
    case 'responder_assigned_demo':
      return 'Help assigned · Demo';
    case 'responder_en_route_demo':
      return 'Responder on the way · Demo';
    case 'arrived_demo':
      return 'Arrived · Demo';
    case 'resolved':
      return 'Resolved · Demo';
    default:
      return 'Standby · Ready';
  }
}

/**
 * Physical rectangular smartwatch simulator sharing one incident model with the phone (Section 11 & 13).
 */
export function WearableDeviceFrame({
  incident,
  phoneConnectivity,
  watchConnectivity,
  onStartCountdown,
  onSendSosNow,
  onCancelCountdown,
  onResetWatchSos,
  onTriggerFallDemo,
  onRespondFallOkay,
  onRespondFallHelp,
  onChangeWatchConnectivity,
  onBackToPhone,
}: WearableDeviceFrameProps) {
  const timeText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const isPhoneOnline = phoneConnectivity === 'internet_available';
  const connLabel = getWatchConnectionLabel(watchConnectivity, isPhoneOnline);
  const isEmergencyActive = incident.incidentStatus !== 'idle';
  const isVibrationAlert = incident.fallDetectedDemo || incident.watchHoldActive;

  return (
    <section
      aria-label="Sahaaya smartwatch simulator"
      className="flex flex-col items-center gap-4 px-3 py-4"
    >
      <h1 className="sr-only">Sahaaya smartwatch simulator</h1>
      {/* Physical Smartwatch Chassis */}
      <div className="relative flex flex-col items-center">
        {/* Top/Bottom band lugs */}
        <div className="h-5 w-28 rounded-t-[10px] bg-[#263A43]" aria-hidden="true" />

        <div
          className={`relative flex h-[300px] w-[256px] flex-col rounded-[36px] border-[8px] border-[#263A43] bg-[#182328] p-3.5 text-white shadow-lg ${
            isVibrationAlert ? 'watch-vibrate' : ''
          }`}
        >
          {/* Physical digital crown detail */}
          <span
            aria-hidden="true"
            className="absolute -right-3 top-14 h-9 w-1.5 rounded-r bg-[#4E5B61]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2.5 top-28 h-6 w-1 rounded-r bg-[#4E5B61]"
          />

          {/* Watch status header */}
          <div className="flex items-center justify-between border-b border-white/15 pb-2 text-xs">
            <span className="font-bold tracking-tight text-white">{timeText}</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white/90">
              {watchConnectivity === 'offline' ? (
                <WifiOff size={12} aria-hidden="true" />
              ) : watchConnectivity === 'independent_lte' ? (
                <Signal size={12} aria-hidden="true" />
              ) : (
                <Bluetooth size={12} aria-hidden="true" />
              )}
              <span>{connLabel.split(' ')[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-white/90">
              <Battery size={13} aria-hidden="true" />
              <span>{incident.watchBatteryPercent}%</span>
            </span>
          </div>

          {/* Watch central interactive face */}
          <div className="flex flex-1 flex-col items-center justify-center py-2">
            {incident.fallDetectedDemo ? (
              <FallDetectionSimulator
                countdownSeconds={incident.fallCountdownSeconds}
                onRespondOkay={onRespondFallOkay}
                onRespondHelp={onRespondFallHelp}
              />
            ) : isEmergencyActive ? (
              <div className="flex w-full flex-col items-center gap-2 text-center">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                    incident.incidentStatus === 'created' ? 'bg-[#B6473D]' : 'bg-[#356B57]'
                  }`}
                >
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>DEMO</span>
                </span>
                <p className="m-0 text-sm font-bold leading-snug text-white">
                  {getWatchStatusText(incident)}
                </p>
                <p className="m-0 text-xs text-white/80">
                  {incident.contactRecords.length > 0
                    ? `Contacts: ${incident.contactStatus.replace('_demo', '')}`
                    : 'No saved contacts'}
                </p>
                {incident.incidentStatus === 'created' ? (
                  <Button
                    type="button"
                    variant="emergency"
                    size="inline"
                    onClick={onSendSosNow}
                    className="mt-1 w-full"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>Retry SOS</span>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    size="inline"
                    onClick={onResetWatchSos}
                    className="mt-1 w-full bg-white text-[#20282D]"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    <span>New SOS</span>
                  </Button>
                )}
              </div>
            ) : (
              <WearableSOSButton
                countdownSeconds={incident.watchCountdownSeconds}
                onStartCountdown={onStartCountdown}
                onSendNow={onSendSosNow}
                onCancelCountdown={onCancelCountdown}
              />
            )}
          </div>

          <div className="border-t border-white/15 pt-1.5 text-center text-xs font-semibold text-white/80">
            {connLabel}
          </div>
        </div>

        <div className="h-5 w-28 rounded-b-[10px] bg-[#263A43]" aria-hidden="true" />
      </div>

      {/* Discreet Simulator Test Strip (Connectivity + Fall Detection + Return) */}
      <div className="flex w-full max-w-[344px] flex-col gap-2.5 rounded-[12px] border border-[#D8DEDE] bg-white p-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-[#20282D]">Watch connectivity mode (Demo)</span>
          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Watch connectivity">
            {[
              { id: 'phone_relay' as const, label: 'BT Relay' },
              { id: 'independent_lte' as const, label: 'LTE' },
              { id: 'offline' as const, label: 'No Signal' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={watchConnectivity === item.id}
                onClick={() => onChangeWatchConnectivity(item.id)}
                className={`min-h-12 rounded-[10px] border px-2 text-xs font-bold transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43] ${
                  watchConnectivity === item.id
                    ? 'border-[#263A43] bg-[#263A43] text-white'
                    : 'border-[#6F7D83] bg-white text-[#20282D] hover:bg-[#E9ECEB]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          {watchConnectivity === 'phone_relay' && !isPhoneOnline && (
            <p className="m-0 text-xs font-medium text-[#94352D]">
              Bluetooth relay cannot send remote alerts while phone is offline. Switch to LTE or
              bring phone online.
            </p>
          )}
        </div>

        <Button
          type="button"
          variant="teal"
          size="inline"
          onClick={onTriggerFallDemo}
          disabled={incident.fallDetectedDemo || isEmergencyActive}
        >
          <Activity size={16} aria-hidden="true" />
          <span>Simulate fall-detection demo</span>
        </Button>

        <Button type="button" variant="quiet" size="inline" onClick={onBackToPhone}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to phone</span>
        </Button>
      </div>
    </section>
  );
}
