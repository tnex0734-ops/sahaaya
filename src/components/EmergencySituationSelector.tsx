import { Activity, Car, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UiCopy } from '@/data/copy';

interface EmergencySituationSelectorProps {
  copy: UiCopy;
  onSelectHeart: () => void;
  onSelectRoad: () => void;
  onSelectUnsure: () => void;
}

/**
 * Bystander Screen 1 ("What happened?"):
 * Structured selector with distinct emergency pathways including non-diagnostic "Not sure".
 */
export function EmergencySituationSelector({
  copy,
  onSelectHeart,
  onSelectRoad,
  onSelectUnsure,
}: EmergencySituationSelectorProps) {
  return (
    <section className="screen-section" aria-labelledby="bystander-choice-heading">
      <div>
        <h1 id="bystander-choice-heading" className="screen-heading">
          {copy.bystander.selectHeading}
        </h1>
        <p className="screen-body mt-1.5 text-sm">
          Choose the closest situation. We will start the 112 demo call next.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <Button type="button" variant="primary" size="choice" onClick={onSelectHeart}>
          <Activity size={20} aria-hidden="true" />
          <span>{copy.bystander.heartOption}</span>
        </Button>

        <Button type="button" variant="primary" size="choice" onClick={onSelectRoad}>
          <Car size={20} aria-hidden="true" />
          <span>{copy.bystander.roadOption}</span>
        </Button>

        <Button type="button" variant="teal" size="choice" onClick={onSelectUnsure}>
          <HelpCircle size={20} aria-hidden="true" />
          <span>{copy.bystander.unsureOption}</span>
        </Button>
      </div>
    </section>
  );
}
