import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "translucent" | "dashed";
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  variant = "default",
  children,
  className = "",
  ...props
}: CardProps) {
  const base = "rounded-2xl border transition-all duration-300 ease-out";
  
  const styles = {
    default:
      "bg-white dark:bg-neutral-900 border-border-light dark:border-border-dark premium-shadow",
    translucent:
      "bg-white/40 dark:bg-neutral-950/20 border-border-light/70 dark:border-border-dark premium-shadow",
    dashed:
      "border-dashed border-border-light dark:border-border-dark bg-white/20 dark:bg-neutral-900/10",
  };

  return (
    <div className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}
