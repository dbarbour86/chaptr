import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full text-left">
        {label && (
          <label className="block font-sans text-[10px] sm:text-[11.5px] font-bold text-neutral-450 dark:text-neutral-500 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full font-sans text-xs px-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-neutral-950/15 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-550 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-700 transition-all ${
              icon ? "pl-10" : ""
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <span className="block font-sans text-[10px] text-red-500 font-bold uppercase tracking-wider">
            {error}
          </span>
        )}
      </div>
    );
  }
);
TextField.displayName = "TextField";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full text-left">
        {label && (
          <label className="block font-sans text-[10px] sm:text-[11.5px] font-bold text-neutral-450 dark:text-neutral-500 uppercase tracking-wider">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`w-full font-sans text-xs px-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-neutral-950/15 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-550 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-700 transition-all resize-none ${className}`}
          {...props}
        />
        {error && (
          <span className="block font-sans text-[10px] text-red-500 font-bold uppercase tracking-wider">
            {error}
          </span>
        )}
      </div>
    );
  }
);
TextArea.displayName = "TextArea";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full text-left">
        {label && (
          <label className="block font-sans text-[10px] sm:text-[11.5px] font-bold text-neutral-450 dark:text-neutral-500 uppercase tracking-wider">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`w-full font-sans text-xs px-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-neutral-950/15 text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-700 transition-all cursor-pointer ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100"
            >
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <span className="block font-sans text-[10px] text-red-500 font-bold uppercase tracking-wider">
            {error}
          </span>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";
