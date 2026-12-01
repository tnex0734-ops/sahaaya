import type { ReactNode } from 'react';
import { Smartphone, Watch } from 'lucide-react';
import type { DevicePreviewMode } from '@/types/sahaaya';

interface DesktopPhoneStageProps {
  devicePreview: DevicePreviewMode;
  onDevicePreviewChange: (mode: DevicePreviewMode) => void;
  watchContent: ReactNode;
  children: ReactNode;
}

/**
 * Centered realistic smartphone presentation on desktop (>=768px) with external Phone/Watch switcher,
 * and full-viewport mobile experience (<768px) respecting safe areas (Section 11 & 14).
 */
export function DesktopPhoneStage({
  devicePreview,
  onDevicePreviewChange,
  watchContent,
  children,
}: DesktopPhoneStageProps) {
  return (
    <div className="desktop-stage">
      <nav className="desktop-device-switcher" aria-label="Device preview switcher">
        <button
          type="button"
          aria-pressed={devicePreview === 'phone'}
          onClick={() => onDevicePreviewChange('phone')}
          className={`inline-flex min-h-12 items-center gap-1.5 rounded-[10px] px-3.5 text-sm font-bold transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43] ${
            devicePreview === 'phone'
              ? 'bg-[#263A43] text-white'
              : 'bg-transparent text-[#20282D] hover:bg-[#E9ECEB]'
          }`}
        >
          <Smartphone size={16} aria-hidden="true" />
          <span>Phone</span>
        </button>

        <button
          type="button"
          aria-pressed={devicePreview === 'watch'}
          onClick={() => onDevicePreviewChange('watch')}
          className={`inline-flex min-h-12 items-center gap-1.5 rounded-[10px] px-3.5 text-sm font-bold transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43] ${
            devicePreview === 'watch'
              ? 'bg-[#263A43] text-white'
              : 'bg-transparent text-[#20282D] hover:bg-[#E9ECEB]'
          }`}
        >
          <Watch size={16} aria-hidden="true" />
          <span>Watch</span>
        </button>
      </nav>

      {devicePreview === 'watch' ? (
        <main className="flex w-full flex-1 items-center justify-center overflow-y-auto md:flex-none">
          {watchContent}
        </main>
      ) : (
        <div className="phone-frame">
          <div className="phone-scroll">{children}</div>
        </div>
      )}
    </div>
  );
}
