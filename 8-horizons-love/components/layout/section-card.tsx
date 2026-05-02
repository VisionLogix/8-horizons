import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  eyebrow,
  description,
  action,
  children,
  className,
}: {
  title?: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-[2rem] border border-teal/10 bg-white/56 p-5 shadow-card backdrop-blur transition-shadow sm:p-6 lg:p-8",
        className,
      )}
    >
      {(title || eyebrow || description || action) && (
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral">{eyebrow}</p>}
            {title && <h2 className="mt-2 font-serif text-3xl leading-tight text-teal sm:text-4xl">{title}</h2>}
            {description && <p className="mt-3 max-w-2xl text-base leading-7 text-teal/66">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
