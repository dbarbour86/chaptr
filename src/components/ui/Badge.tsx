import React from "react";

interface BadgeProps {
  variant?: "primary" | "secondary" | "success" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant = "neutral",
  children,
  className = "",
}: BadgeProps) {
  const base =
    "inline-flex items-center px-2.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-wider select-none border transition-colors";
  
  const styles = {
    primary:
      "bg-[#2B543A]/10 border-[#2B543A]/20 text-[#2B543A] dark:bg-brand-green/20 dark:border-brand-green/30 dark:text-brand-green",
    secondary:
      "bg-white dark:bg-neutral-900 border-border-light dark:border-border-dark text-neutral-600 dark:text-neutral-3.5 hover:border-neutral-300 dark:hover:border-neutral-800 shadow-2xs",
    success:
      "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100/60 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400",
    neutral:
      "bg-neutral-100/80 dark:bg-neutral-900/60 border-border-light dark:border-border-dark text-neutral-450 dark:text-neutral-500",
  };

  return (
    <span className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
