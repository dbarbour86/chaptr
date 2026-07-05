import React from "react";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Avatar({
  src,
  name,
  size = "md",
  className = "",
}: AvatarProps) {
  const isImage = src && src.startsWith("http");

  const sizeClasses = {
    sm: "w-7 h-7 text-[9px] font-sans font-bold",
    md: "w-12 h-12 text-sm font-sans font-bold",
    lg: "w-24 h-24 sm:w-28 sm:h-28 text-3xl font-serif font-extrabold",
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const commonClass = `${sizeClasses[size]} rounded-full border border-border-light dark:border-border-dark shadow-2xs select-none object-cover`;

  if (isImage) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img src={src} alt={name} className={`${commonClass} ${className}`} />
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-[#2B543A] dark:bg-[#1E3E2A] text-[#FAF9F6] ${commonClass} ${className}`}
    >
      {initials}
    </div>
  );
}
