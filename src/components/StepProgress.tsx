import { Progress } from '@/components/ui/progress';

interface StepProgressProps {
  current: number;
  total: number;
  label?: string;
}

/**
 * Clean inline step progress built on Radix Progress.
 * Communicates sequence plainly without uppercase pill kickers.
 */
export function StepProgress({ current, total, label }: StepProgressProps) {
  const percent = Math.round((current / Math.max(1, total)) * 100);
  const display = label ?? `Step ${current} of ${total}`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs font-semibold text-[#4E5B61]">
        <span>{display}</span>
        <span>{percent}%</span>
      </div>
      <Progress value={percent} aria-label={display} />
    </div>
  );
}
