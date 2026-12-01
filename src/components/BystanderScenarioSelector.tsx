import { Activity, Car, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UiCopy } from '@/data/copy';

interface BystanderScenarioSelectorProps {
  copy: UiCopy;
  onSelectHeart: () => void;
  onSelectRoad: () => void;
  onSelectUnsure: () => void;
}

/**
 * Bystander Screen 1 ("What happened?"):
 * Entry options for chest pain, road accident, or guided "Not sure" triage.
 */
export function BystanderScenarioSelector({
  copy,
  onSelectHeart,
  onSelectRoad,
  onSelectUnsure,
}: BystanderScenarioSelectorProps) {
  return (
    <section className="screen-section" aria-labelledby="bystander-choice-heading">
      <div>
        <h1 id="bystander-choice-heading" className="screen-heading">
          {copy.bystander.selectHeading}
        </h1>
        <p className="screen-body mt-1.5 text-sm">
          Choose the closest situation. Emergency calling starts next without blocking guidance.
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
