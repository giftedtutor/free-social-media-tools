import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-6 shadow-sm ${
        hover
          ? "transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-indigo-500/10"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
