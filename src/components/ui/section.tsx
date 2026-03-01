import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  contained?: boolean;
  padded?: boolean;
}

export function Section({
  as: As = "section",
  contained = true,
  padded = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <As className={cn(padded && "py-16 md:py-24", className)} {...props}>
      {contained ? (
        <div className="container mx-auto px-4 md:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </As>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center")}>
      {eyebrow && (
        <span className={cn(
          "inline-block text-sm font-bold uppercase tracking-widest mb-3",
          light ? "text-feast-gold" : "text-feast-orange"
        )}>
          {eyebrow}
        </span>
      )}
      <h2 className={cn(
        "font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight",
        light ? "text-white" : "text-feast-charcoal"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mt-4 text-lg md:text-xl leading-relaxed max-w-3xl",
          centered && "mx-auto",
          light ? "text-white/80" : "text-feast-muted"
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
