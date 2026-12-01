import { HandHelping } from 'lucide-react';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import { Button } from '@/components/ui/button';
import type { UiCopy } from '@/data/copy';

interface HomeSOSProps {
  copy: UiCopy;
  onSendSos: () => void;
  onHelpSomeone: () => void;
}

/**
 * Clean, distraction-free Home screen with deliberate hierarchy:
 * 1. Primary SOS action (EmergencySOSButton)
 * 2. Help someone else (guided bystander flow)
 */
export function HomeSOS({ copy, onSendSos, onHelpSomeone }: HomeSOSProps) {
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

      <p className="m-0 border-t border-[#D8DEDE] pt-3 text-xs text-[#4E5B61]">
        {copy.home.demoNote}
      </p>
    </section>
  );
}
