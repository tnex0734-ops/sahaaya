import { Button } from '@/components/ui/button';
import type { GuidanceOption } from '@/data/scenarios';

interface MedicalConditionSelectorProps {
  options: GuidanceOption[];
  onSelect: (option: GuidanceOption) => void;
}

/**
 * Dedicated branching choice controls for responsiveness, breathing,
 * and bleeding-severity assessments inside guided emergency flows.
 */
export function MedicalConditionSelector({ options, onSelect }: MedicalConditionSelectorProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((opt) => {
        const variant =
          opt.tone === 'emergency'
            ? 'emergency'
            : opt.tone === 'primary'
              ? 'primary'
              : opt.tone === 'teal'
                ? 'teal'
                : 'secondary';

        return (
          <Button key={opt.label} type="button" variant={variant} onClick={() => onSelect(opt)}>
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}
