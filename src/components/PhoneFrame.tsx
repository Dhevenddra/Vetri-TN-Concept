import { ReactNode } from 'react';
import { Signal, Wifi, BatteryFull } from 'lucide-react';

interface PhoneFrameProps {
  children: ReactNode;
  /** Hide the status bar (rare — e.g. immersive splash). Default false. */
  hideStatusBar?: boolean;
  /** Hide the home indicator. Default false. */
  hideHomeIndicator?: boolean;
}

/**
 * 390×844 phone canvas. All screens render inside this.
 * Don't put anything outside this — we lock to mobile dimensions.
 */
export default function PhoneFrame({
  children,
  hideStatusBar = false,
  hideHomeIndicator = false,
}: PhoneFrameProps) {
  return (
    <div className="phone-canvas">
      {!hideStatusBar && (
        <div className="status-bar">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-4 h-4" strokeWidth={2.5} />
            <Wifi className="w-4 h-4" strokeWidth={2.5} />
            <BatteryFull className="w-5 h-5" strokeWidth={2} />
          </div>
        </div>
      )}

      <div className="flex-1 h-[calc(844px-44px)] overflow-y-auto no-scrollbar">
        {children}
      </div>

      {!hideHomeIndicator && <div className="home-indicator" />}
    </div>
  );
}
