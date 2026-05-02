import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface SoftButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "primary" | "outline" | "ghost";
}

const variants = {
  primary: "bg-teal text-parchment shadow-glow hover:bg-teal/90 active:translate-y-px",
  outline: "border border-teal/12 bg-white/58 text-teal shadow-sm hover:bg-white/85 active:translate-y-px",
  ghost: "text-teal/72 hover:bg-white/50 hover:text-teal active:translate-y-px",
};

export const SoftButton = React.forwardRef<HTMLButtonElement, SoftButtonProps>(
  ({ asChild = false, variant = "primary", className, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment disabled:pointer-events-none disabled:opacity-45",
          variants[variant],
          className,
        )}
        {...props}
      />
    );
  },
);
SoftButton.displayName = "SoftButton";
