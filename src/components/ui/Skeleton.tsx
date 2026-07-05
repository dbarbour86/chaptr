import React from "react";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "rectangular" | "circle";
}

export default function Skeleton({
  className = "",
  variant = "rectangular",
}: SkeletonProps) {
  const shapes = {
    text: "h-3.5 w-4/5 rounded-sm",
    rectangular: "w-full rounded-md",
    circle: "rounded-full",
  };

  return (
    <div className={`shimmer-bg ${shapes[variant]} ${className}`} />
  );
}
