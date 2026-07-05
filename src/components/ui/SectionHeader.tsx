import React from "react";
import Badge from "./Badge";

interface SectionHeaderProps {
  title: string;
  count?: number;
  action?: React.ReactNode;
  className?: string;
}

export default function SectionHeader({
  title,
  count,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex items-center justify-between pb-1 select-none ${className}`}>
      <div className="flex items-center space-x-3">
        <h2 className="font-serif text-lg sm:text-xl font-extrabold text-neutral-900 dark:text-white">
          {title}
        </h2>
        {count !== undefined && (
          <Badge variant="neutral">
            {count}
          </Badge>
        )}
      </div>
      {action && <div className="flex items-center">{action}</div>}
    </div>
  );
}
