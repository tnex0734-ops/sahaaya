import { RotateCcw, User, Watch } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { UiCopy } from '@/data/copy';
import type { NetworkDemoMode } from '@/types/sahaaya';

interface NetworkDemoControlsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  copy: UiCopy;
  networkMode: NetworkDemoMode;
  isSimulationActive: boolean;
  onSelectNetworkMode: (mode: NetworkDemoMode) => void;
  onOpenProfile: () => void;
  onOpenWearable: () => void;
  onRestartSimulation: () => void;
}

export function NetworkDemoControls({
  open,
  onOpenChange,
  copy,
  networkMode,
  isSimulationActive,
  onSelectNetworkMode,
  onOpenProfile,
  onOpenWearable,
  onRestartSimulation,
}: NetworkDemoControlsProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={copy.demoControls.close}>
        <DialogHeader>
          <DialogTitle>{copy.demoControls.title}</DialogTitle>
          <DialogDescription>{copy.demoControls.subtitle}</DialogDescription>
        </DialogHeader>

        <Button type="button" variant="secondary" onClick={onOpenProfile}>
          <User size={18} aria-hidden="true" />
          <span>{copy.demoControls.openProfile}</span>
        </Button>

        <fieldset
          className="m-0 flex flex-col gap-2 border-0 p-0"
          aria-label={copy.demoControls.networkTitle}
        >
          <legend className="mb-1 text-sm font-bold text-[#20282D]">
            {copy.demoControls.networkTitle}
          </legend>

          {[
            { id: 'online' as const, label: copy.demoControls.netOnline },
            { id: 'cellular_only' as const, label: copy.demoControls.netCellularOnly },
            { id: 'no_signal' as const, label: copy.demoControls.netNoSignal },
          ].map((option) => (
            <label
              key={option.id}
              className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[12px] border border-[#6F7D83] bg-white px-3 py-2 text-sm font-medium text-[#20282D] has-[:checked]:border-[#4A6B68] has-[:checked]:bg-[#E9ECEB]"
            >
              <input
                type="radio"
                name="demo-network-mode"
                checked={networkMode === option.id}
                onChange={() => onSelectNetworkMode(option.id)}
                className="h-5 w-5 shrink-0 accent-[#263A43]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>

        <Button type="button" variant="teal" onClick={onOpenWearable}>
          <Watch size={18} aria-hidden="true" />
          <span>{copy.demoControls.wearableButton}</span>
        </Button>

        {isSimulationActive ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="quiet">
                <RotateCcw size={18} aria-hidden="true" />
                <span>{copy.demoControls.restartSimulation}</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>{copy.demoControls.confirmRestartTitle}</AlertDialogTitle>
              <AlertDialogDescription>
                {copy.demoControls.confirmRestartBody}
              </AlertDialogDescription>
              <div className="flex gap-3">
                <AlertDialogCancel>{copy.demoControls.keepActive}</AlertDialogCancel>
                <AlertDialogAction onClick={onRestartSimulation}>
                  {copy.demoControls.confirmRestartAction}
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        ) : (
          <Button type="button" variant="quiet" onClick={onRestartSimulation}>
            <RotateCcw size={18} aria-hidden="true" />
            <span>{copy.demoControls.restartSimulation}</span>
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
