import React from "react";

interface DividerProps {
  className?: string;
}

export default function Divider({ className = "" }: DividerProps) {
  return (
    <hr
      className={`border-t border-border-light/60 dark:border-border-dark/60 w-full transition-colors ${className}`}
    />
  );
}
