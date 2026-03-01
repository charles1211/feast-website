"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-feast-gold to-feast-orange text-white shadow-gold hover:shadow-gold-hover hover:scale-105 focus-visible:ring-feast-gold",
        secondary:
          "bg-white text-feast-charcoal border-2 border-feast-gold hover:bg-feast-warm hover:scale-105 focus-visible:ring-feast-gold",
        outline:
          "border-2 border-white/60 text-white hover:bg-white/10 hover:border-white hover:scale-105",
        ghost:
          "text-feast-charcoal hover:bg-feast-warm hover:text-feast-orange",
        sky:
          "bg-gradient-to-r from-sky-500 to-sky-700 text-white shadow-md hover:shadow-lg hover:scale-105",
        dark:
          "bg-feast-charcoal text-white hover:bg-feast-charcoal/90 hover:scale-105",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-13 px-8 text-lg",
        xl: "h-15 px-10 text-xl",
        icon: "h-10 w-10",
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
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
