import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[2.25rem] border border-gold/20 bg-gradient-to-br from-white/78 via-parchment/72 to-sage/16 p-6 shadow-glow sm:p-8 lg:p-10",
        className,
      )}
    >
      <div className="absolute right-8 top-8 hidden size-36 rounded-full border border-gold/25 lg:block" />
      <div className="absolute -bottom-14 right-16 size-40 rounded-full bg-coral/12 blur-3xl" />
      <div className="relative max-w-4xl">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>}
        <h1 className="mt-3 font-serif text-5xl leading-[0.98] tracking-tight text-teal sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-8 text-teal/70">{description}</p>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
