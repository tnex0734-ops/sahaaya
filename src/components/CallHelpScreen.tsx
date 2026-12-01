import type { ReactNode } from 'react';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import type { UiCopy } from '@/data/copy';
import { publicAsset } from '@/lib/assets';
import type { BystanderTopic, EmergencySimulationState } from '@/types/sahaaya';

interface CallHelpScreenProps {
  copy: UiCopy;
  topic: BystanderTopic | null;
  simulation: EmergencySimulationState;
  onDial112: () => void;
  offlinePanel?: ReactNode;
}

/**
 * Bystander Screen 2 ("Call for emergency help"):
 * One dominant Dial 112 button initiating the fixed status simulation
 * or transparent offline recovery without leaving the application.
 */
export function CallHelpScreen({
  copy,
  topic,
  simulation,
  onDial112,
  offlinePanel,
}: CallHelpScreenProps) {
  const isActive = simulation.callState !== 'idle';
  const isOnline = simulation.networkMode === 'online';

  const topicInstruction =
    topic === 'road'
      ? copy.bystander.callInstructionRoad
      : topic === 'unsure'
        ? copy.bystander.callInstructionUnsure
        : copy.bystander.callInstructionHeart;

  return (
    <section className="screen-section" aria-labelledby="call-help-heading">
      <div>
        <h1 id="call-help-heading" className="screen-heading">
          {copy.bystander.callHeading}
        </h1>
        <p className="screen-body mt-2">{topicInstruction}</p>
      </div>

      {isOnline && (
        <>
          <div className="illustration-frame">
            <img
              src={publicAsset('assets/illustrations/06_call_112_phone.png')}
              alt="Smartphone displaying 112 emergency demo call"
            />
          </div>

          <EmergencySOSButton
            label={copy.bystander.dialButton}
            activeLabel={copy.bystander.dialStarted}
            isActive={isActive}
            onClick={onDial112}
            size="sos"
          />
        </>
      )}

      {!isOnline && offlinePanel}
    </section>
  );
}
