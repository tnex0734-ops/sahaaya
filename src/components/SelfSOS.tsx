import type { ReactNode } from 'react';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import type { UiCopy } from '@/data/copy';
import { publicAsset } from '@/lib/assets';
import type { SharedIncidentState, UserProfile } from '@/types/sahaaya';

interface SelfSOSProps {
  copy: UiCopy;
  profile: UserProfile;
  incident: SharedIncidentState;
  onDial112: () => void;
  offlinePanel?: ReactNode;
}

export function SelfSOS({ copy, profile, incident, onDial112, offlinePanel }: SelfSOSProps) {
  const isOnline = incident.phoneConnectivity === 'internet_available';
  const isResponderEnRoute =
    isOnline &&
    (incident.incidentStatus === 'responder_en_route_demo' ||
      incident.incidentStatus === 'arrived_demo');
  const isCallActive = incident.incidentStatus !== 'idle';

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
          <div className="illustration-frame illustration-frame--action">
            <img
              src={
                isResponderEnRoute
                  ? publicAsset('assets/illustrations/08_ambulance_response.png')
                  : publicAsset('assets/illustrations/03_call_112.webp')
              }
              alt={
                isResponderEnRoute
                  ? 'Simulated demo ambulance illustration'
                  : 'Person speaking with 112 emergency operator on mobile phone'
              }
            />
          </div>

          {profile.contacts.length > 0 && (
            <div className="rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
              Trusted contacts active in right-side indicator:{' '}
              {profile.contacts.map((c) => c.name).join(', ')}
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
