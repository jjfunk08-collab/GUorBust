import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "navy" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

const variants: Record<Variant, string> = {
  primary:
    "bg-bb-blue text-white hover:bg-bb-bluehover focus-visible:ring-bb-blue",
  outline:
    "border border-bb-blue text-bb-blue bg-white hover:bg-bb-blue/5 focus-visible:ring-bb-blue",
  ghost:
    "text-bb-ink hover:bg-black/5 focus-visible:ring-bb-slate",
  navy:
    "bg-white text-bb-navy border border-white hover:bg-white/90 focus-visible:ring-white",
  danger:
    "bg-bb-flag text-white hover:opacity-90 focus-visible:ring-bb-flag",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-sm rounded-full",
  md: "h-10 px-5 text-sm rounded-full",
  lg: "h-12 px-7 text-base rounded-full",
  icon: "h-9 w-9 rounded-full p-0",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
