import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { MedicalConditionSelector } from '@/components/MedicalConditionSelector';
import { StepProgress } from '@/components/StepProgress';
import { Button } from '@/components/ui/button';
import { GUIDANCE_STEPS, type GuidanceOption } from '@/data/scenarios';
import type { GuidanceStepId } from '@/types/sahaaya';

interface GuidedInstructionCardProps {
  stepId: GuidanceStepId;
  onSelectOption: (option: GuidanceOption) => void;
}

/**
 * Progressive single-step emergency guidance view:
 * Sentence-case headline, clean Radix progress when sequenced,
 * restrained safety note only where clinically required, and focused media.
 */
export function GuidedInstructionCard({ stepId, onSelectOption }: GuidedInstructionCardProps) {
  const step = GUIDANCE_STEPS[stepId];
  const [rhythmActive, setRhythmActive] = useState(false);

  return (
    <section className="screen-section" aria-labelledby={`step-heading-${step.id}`}>
      {step.progress && (
        <StepProgress
          current={step.progress.current}
          total={step.progress.total}
          label={step.progress.label}
        />
      )}

      <div>
        <h1 id={`step-heading-${step.id}`} className="screen-heading">
          {step.heading}
        </h1>
        {step.instruction && <p className="screen-body mt-2">{step.instruction}</p>}
      </div>

      {step.cautionNote && (
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-[12px] border border-[#D9C398] bg-[#FAF4E6] p-3 text-sm font-medium text-[#20282D]"
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#8A621F]" aria-hidden="true" />
          <span>{step.cautionNote}</span>
        </div>
      )}

      {step.illustrationSrc && (
        <div
          className={
            step.containIllustration
              ? 'illustration-frame illustration-frame--contain'
              : 'illustration-frame'
          }
        >
          <img src={step.illustrationSrc} alt={step.illustrationAlt ?? ''} />
        </div>
      )}

      {step.bullets && (
        <ul className="step-list">
          {step.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}

      {step.showCompressionCue && (
        <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] px-3 py-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#20282D]">
            <span
              className={`rhythm-dot${rhythmActive ? ' rhythm-dot--active' : ''}`}
              aria-hidden="true"
            />
            <span>110 BPM visual rhythm</span>
          </div>
          <Button
            type="button"
            variant={rhythmActive ? 'primary' : 'quiet'}
            size="inline"
            aria-pressed={rhythmActive}
            onClick={() => setRhythmActive((prev) => !prev)}
          >
            {rhythmActive ? 'Pause beat' : 'Start beat'}
          </Button>
        </div>
      )}

      {step.options && (
        <MedicalConditionSelector options={step.options} onSelect={onSelectOption} />
      )}
    </section>
  );
}
