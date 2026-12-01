import type { ReactNode } from 'react';

interface DesktopPhoneStageProps {
  children: ReactNode;
}

/**
 * On desktop (>=768px), displays one centered phone-sized prototype frame
 * fitting vertically inside the viewport. On mobile (<768px), renders edge-to-edge.
 */
export function DesktopPhoneStage({ children }: DesktopPhoneStageProps) {
  return (
    <div className="desktop-stage">
      <div className="phone-viewport">{children}</div>
    </div>
  );
}
