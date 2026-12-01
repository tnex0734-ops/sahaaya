import { HandHelping, User, Users, Watch } from 'lucide-react';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import { Button } from '@/components/ui/button';
import type { UiCopy } from '@/data/copy';

interface EmergencyActionSelectorProps {
  copy: UiCopy;
  contactCount: number;
  onSendSos: () => void;
  onHelpSomeone: () => void;
  onOpenProfile: () => void;
  onOpenWatch: () => void;
}

/**
 * Clean, calm Home screen (Section 06 & 13):
 * Strictly two prominent primary actions (SEND SOS + HELP SOMEONE ELSE)
 * with unobtrusive secondary access to profile, contacts, and wearable mode.
 */
export function EmergencyActionSelector({
  copy,
  contactCount,
  onSendSos,
  onHelpSomeone,
  onOpenProfile,
  onOpenWatch,
}: EmergencyActionSelectorProps) {
  return (
    <section className="screen-section home-section" aria-labelledby="home-heading">
      <div>
        <h1 id="home-heading" className="screen-heading">
          {copy.home.heading}
        </h1>
        <p className="screen-body mt-1.5">{copy.home.subtitle}</p>
      </div>

      <div className="flex flex-col gap-3">
        <EmergencySOSButton label={copy.home.sendSos} onClick={onSendSos} size="sos" />

        <Button type="button" variant="secondary" size="choice" onClick={onHelpSomeone}>
          <HandHelping size={22} aria-hidden="true" />
          <span>{copy.home.helpSomeone}</span>
        </Button>
      </div>

      <div className="flex flex-col gap-2 border-t border-[#D8DEDE] pt-3">
        <div className="flex gap-2">
          <Button
            type="button"
            variant="quiet"
            size="inline"
            className="flex-1"
            onClick={onOpenProfile}
          >
            <Users size={16} aria-hidden="true" />
            <span>Contacts ({contactCount}) &amp; profile</span>
          </Button>

          <Button
            type="button"
            variant="quiet"
            size="inline"
            className="flex-1"
            onClick={onOpenWatch}
          >
            <Watch size={16} aria-hidden="true" />
            <span>Watch simulator</span>
          </Button>
        </div>

        <p className="m-0 flex items-center gap-1.5 text-xs text-[#4E5B61]">
          <User size={13} aria-hidden="true" />
          <span>{copy.home.demoNote}</span>
        </p>
      </div>
    </section>
  );
}
