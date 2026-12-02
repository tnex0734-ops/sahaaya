import { MapPin, Watch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { publicAsset } from '@/lib/assets';
import type { SharedIncidentState, UserProfile } from '@/types/sahaaya';

interface OfflineHelperPlacardProps {
  incident: SharedIncidentState;
  profile: UserProfile;
  onOpenWatch: () => void;
}

/**
 * Full-focus helper instruction screen when asking someone nearby to call 112 (Section 10).
 */
export function OfflineHelperPlacard({
  incident,
  profile,
  onOpenWatch,
}: OfflineHelperPlacardProps) {
  return (
    <section className="screen-section" aria-labelledby="helper-placard-heading">
      <div className="rounded-[12px] border-2 border-[#B6473D] bg-[#FBEEF0] p-4">
        <h1
          id="helper-placard-heading"
          className="m-0 text-2xl font-bold leading-tight text-[#94352D]"
        >
          Please call 112 now.
        </h1>
        <p className="mt-2 mb-0 text-base leading-normal text-[#20282D]">
          This phone has no signal and could not send an emergency alert. Please dial 112 on a
          working mobile or landline, or alert a nearby shop, security desk, or police officer.
        </p>
      </div>

      <div className="illustration-frame illustration-frame--contain">
        <img
          src={publicAsset('assets/illustrations/16_get_nearby_help.webp')}
          alt="Bystander asking another person nearby to call 112"
        />
      </div>

      <div className="flex items-start gap-2.5 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
        <MapPin size={18} className="mt-0.5 shrink-0 text-[#263A43]" aria-hidden="true" />
        <div className="flex flex-col gap-0.5">
          <strong className="font-bold">{incident.lastKnownLandmark}</strong>
          <span className="text-[#4E5B61]">Last known timestamp: {incident.lastKnownAt}</span>
          <span className="text-[#4E5B61]">
            Status: Not sent (saved locally at {incident.savedLocallyAt ?? incident.lastKnownAt})
          </span>
        </div>
      </div>

      {(profile.name || profile.conditions || profile.allergies || profile.healthNote) && (
        <div className="rounded-[12px] border border-[#D8DEDE] bg-white p-3 text-sm text-[#20282D]">
          {profile.name && <div className="font-bold">Person: {profile.name}</div>}
          {profile.conditions && (
            <div className="mt-1 text-[#4E5B61]">Conditions: {profile.conditions}</div>
          )}
          {profile.allergies && (
            <div className="mt-1 text-[#4E5B61]">Allergies: {profile.allergies}</div>
          )}
          {profile.healthNote && (
            <div className="mt-1 text-[#4E5B61]">Note: {profile.healthNote}</div>
          )}
        </div>
      )}

      <Button type="button" variant="teal" onClick={onOpenWatch}>
        <Watch size={18} aria-hidden="true" />
        <span>Open wearable LTE backup</span>
      </Button>
    </section>
  );
}
