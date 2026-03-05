import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] text-sm font-medium transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-foreground)] px-6 py-3 text-[var(--color-background)] hover:-translate-y-0.5 hover:opacity-90",
        secondary:
          "border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 text-[var(--color-foreground)] hover:bg-[var(--color-accent-soft)]",
        ghost:
          "px-3 py-2 text-[var(--color-foreground)] hover:bg-[var(--color-accent-soft)]",
        inverse:
          "bg-[var(--color-background)] px-6 py-3 text-[var(--color-foreground)] hover:-translate-y-0.5",
      },
      size: {
        sm: "h-10",
        md: "h-12",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
