import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-white/[0.05] text-neutral-300 border-white/[0.06]",
  accent: "bg-accent-soft text-accent border-accent/20",
  outline: "bg-transparent text-neutral-400 border-white/10",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/** 小标签 / 技术栈 chip */
function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        "transition-colors duration-200",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
