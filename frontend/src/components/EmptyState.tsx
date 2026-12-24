import React from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center">
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
      {icon}
    </div>
    <h4 className="text-base font-semibold text-slate-900">{title}</h4>
    <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    {actionLabel && onAction && (
      <Button onClick={onAction} className="mt-5" size="md">
        {actionLabel}
      </Button>
    )}
  </div>
);
