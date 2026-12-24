import React from "react";
import { Sparkles } from "lucide-react";

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => (
  <div className="inline-flex items-center gap-2.5">
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
      <Sparkles className="h-5 w-5" />
    </div>
    {!compact && (
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-slate-900">
          Resume<span className="text-blue-600">IQ</span>
        </span>
        <span className="text-[11px] font-medium text-slate-500">AI ATS Analyzer</span>
      </div>
    )}
  </div>
);
