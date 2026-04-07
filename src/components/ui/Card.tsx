"use client";

import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export default function Card({
  children,
  className,
  hover = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "card-solid rounded-xl p-6 transition-colors",
        hover && "hover:border-slate-600",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
