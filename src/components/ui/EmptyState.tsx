import React from "react";
import Card from "./Card";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export default function EmptyState({
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <Card
      variant="dashed"
      className={`text-center py-12 p-6 max-w-md mx-auto select-none ${className}`}
    >
      {/* Standalone dot icon container */}
      <div className="w-9 h-9 rounded-full bg-white dark:bg-neutral-950 border border-border-light dark:border-border-dark flex items-center justify-center relative mx-auto mb-4 shadow-2xs">
        <span className="w-2 h-2 rounded-full bg-[#2B543A] dark:bg-brand-green" />
      </div>
      
      <h3 className="font-serif text-base font-bold text-neutral-850 dark:text-neutral-200 mb-1.5">
        {title}
      </h3>
      <p className="font-sans text-xs text-neutral-450 dark:text-neutral-500 mb-6 max-w-xs mx-auto leading-relaxed">
        {description}
      </p>
      
      {action && <div className="flex justify-center">{action}</div>}
    </Card>
  );
}
