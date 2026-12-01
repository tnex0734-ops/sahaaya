import type { ReactNode } from 'react';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import type { UiCopy } from '@/data/copy';
import { publicAsset } from '@/lib/assets';
import type { EmergencySimulationState, UserProfile } from '@/types/sahaaya';

interface SelfSOSProps {
  copy: UiCopy;
  profile: UserProfile;
  simulation: EmergencySimulationState;
  onDial112: () => void;
  offlinePanel?: ReactNode;
}

export function SelfSOS({ copy, profile, simulation, onDial112, offlinePanel }: SelfSOSProps) {
  const isOnline = simulation.networkMode === 'online';
  const isResponderEnRoute = isOnline && simulation.callState === 'responder_en_route_demo';
  const isCallActive = simulation.callState !== 'idle';

  return (
    <section className="screen-section" aria-labelledby="self-sos-heading">
      <div>
        <h1 id="self-sos-heading" className="screen-heading">
          {isOnline ? copy.selfSos.heading : 'SOS: Check connection'}
        </h1>
        {isOnline && <p className="screen-body mt-2">{copy.selfSos.instruction}</p>}
      </div>

      {isOnline && (
        <>
          <div className="illustration-frame">
            <img
              src={
                isResponderEnRoute
                  ? publicAsset('assets/illustrations/08_ambulance_response.png')
                  : publicAsset('assets/illustrations/06_call_112_phone.png')
              }
              alt={
                isResponderEnRoute
                  ? 'Simulated demo ambulance illustration'
                  : 'Smartphone displaying 112 emergency demo call'
              }
            />
          </div>

          {profile.contacts.length > 0 && (
            <div className="rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
              Local demo contacts saved: {profile.contacts.map((c) => c.name).join(', ')}
            </div>
          )}

          <EmergencySOSButton
            label={copy.selfSos.dialAgain}
            activeLabel={copy.selfSos.dialActive}
            isActive={isCallActive}
            onClick={onDial112}
            size="default"
          />
        </>
      )}

      {!isOnline && offlinePanel}
    </section>
  );
}
