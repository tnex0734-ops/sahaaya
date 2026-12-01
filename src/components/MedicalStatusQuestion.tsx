import { Button } from '@/components/ui/button';
import type { GuidanceOption } from '@/data/scenarios';

interface MedicalStatusQuestionProps {
  options: GuidanceOption[];
  onSelect: (option: GuidanceOption) => void;
}

/**
 * Dedicated decision selector for responsiveness, breathing,
 * and bleeding-severity branches inside guided first aid (Section 09 & 13).
 */
export function MedicalStatusQuestion({ options, onSelect }: MedicalStatusQuestionProps) {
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
