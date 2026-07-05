import Link from "next/link";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  variant = "primary",
  href,
  target,
  rel,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-semibold text-xs rounded-lg transition-all duration-150 ease-out focus:outline-none focus:ring-1 focus:ring-brand-green/30 disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.01] active:scale-[0.99] active:translate-y-[0.5px] cursor-pointer px-4.5 py-2.5";

  const variants = {
    primary:
      "bg-[#2B543A] hover:bg-[#1E3E2A] text-[#FAF9F6] border border-[#2B543A] hover:border-[#1E3E2A] shadow-xs hover:shadow-sm",
    secondary:
      "bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 shadow-2xs hover:border-neutral-300 dark:hover:border-neutral-800",
    outline:
      "border border-[#2B543A] text-[#2B543A] hover:bg-[#2B543A] hover:text-[#FAF9F6] dark:border-brand-green dark:text-brand-green dark:hover:bg-brand-green dark:hover:text-white",
    ghost:
      "text-neutral-500 dark:text-neutral-400 hover:text-neutral-850 dark:hover:text-neutral-100 hover:bg-neutral-100/50 dark:hover:bg-neutral-800/40",
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={buttonClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
}
