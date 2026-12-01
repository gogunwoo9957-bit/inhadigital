import type { ReactNode } from 'react';
import { Signal, Wifi, BatteryFull } from 'lucide-react';

interface PhoneFrameProps {
  children: ReactNode;
  toastMessage: string | null;
  darkStatus?: boolean;
}

export function PhoneFrame({ children, toastMessage, darkStatus = false }: PhoneFrameProps) {
  return (
    <div className="min-h-dvh w-full bg-[#E8EDF4] flex items-center justify-center sm:py-5 sm:px-4">
      <div
        className="relative w-full sm:w-[390px] h-dvh sm:h-[844px] sm:max-h-[calc(100dvh-2.5rem)] bg-white sm:rounded-[44px] sm:border-[8px] sm:border-[#121C2E] sm:shadow-[0_28px_70px_-18px_rgba(15,40,84,0.32)] overflow-hidden flex flex-col"
      >
        {/* Top Mobile Status Bar */}
        <div
          className={`shrink-0 h-11 px-6 flex items-center justify-between select-none z-40 transition-colors ${
            darkStatus ? 'bg-[#0F2854] text-white' : 'bg-white text-slate-900'
          }`}
        >
          <span className="text-[13px] font-semibold tracking-tight font-mono-num">9:41</span>

          {/* Dynamic Island */}
          <div
            className="hidden sm:block w-[92px] h-[24px] bg-[#0B111E] rounded-full"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
            <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
            <BatteryFull className="w-4 h-4 stroke-[2.2]" />
          </div>
        </div>

        {/* Main Viewport Content */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[#F8FAFC]">
          {children}

          {/* Floating Toast Feedback */}
          {toastMessage && (
            <div className="pointer-events-none absolute top-3 left-4 right-4 z-50 flex justify-center">
              <div className="bg-[#0F2854]/95 text-white text-[13px] font-medium px-4 py-2.5 rounded-2xl shadow-lg backdrop-blur-md text-center">
                {toastMessage}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Home Indicator Bar (Desktop frame) */}
        <div className="hidden sm:flex shrink-0 h-5 bg-white items-center justify-center border-t border-slate-100/60">
          <div className="w-32 h-1 rounded-full bg-slate-900/20" />
        </div>
      </div>
    </div>
  );
}
