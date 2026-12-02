import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { MedicalStatusQuestion } from '@/components/MedicalStatusQuestion';
import { StepProgress } from '@/components/StepProgress';
import { Button } from '@/components/ui/button';
import { getGuidanceStep, type GuidanceOption } from '@/data/scenarios';
import type { GuidanceStepId, Language } from '@/types/sahaaya';

interface GuidedFirstAidStepProps {
  stepId: GuidanceStepId;
  language: Language;
  onSelectOption: (option: GuidanceOption) => void;
}

/**
 * Approved visual-first guided first-aid screen:
 * 1. Quiet step progress indicator
 * 2. Strong, short heading
 * 3. Action-specific uncropped illustration
 * 4. One plain-language instruction + compact metrics / essential caution
 * 5. Contextual branching choices (with sticky Back/Next below)
 */
export function GuidedFirstAidStep({ stepId, language, onSelectOption }: GuidedFirstAidStepProps) {
  const step = getGuidanceStep(stepId, language);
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

      <h1 id={`step-heading-${step.id}`} className="screen-heading">
        {step.heading}
      </h1>

      <div className="illustration-frame illustration-frame--action">
        <img src={step.illustrationSrc} alt={step.illustrationAlt} />
      </div>

      {step.instruction && <p className="screen-body">{step.instruction}</p>}

      {step.metrics && step.metrics.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="Compression metrics">
          {step.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-[10px] border border-[#D8DEDE] bg-[#F3F4F2] px-2.5 py-1 text-xs font-bold text-[#20282D]"
            >
              {metric}
            </span>
          ))}
        </div>
      )}

      {step.cautionNote && (
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-[12px] border border-[#D9C398] bg-[#FAF4E6] p-3 text-sm font-medium text-[#20282D]"
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#8A621F]" aria-hidden="true" />
          <span>{step.cautionNote}</span>
        </div>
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

      {step.options && <MedicalStatusQuestion options={step.options} onSelect={onSelectOption} />}
    </section>
  );
}
