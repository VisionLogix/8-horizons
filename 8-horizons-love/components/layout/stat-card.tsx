import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = "teal",
}: {
  label: string;
  value: string;
  helper?: string;
  icon?: LucideIcon;
  tone?: "teal" | "gold" | "coral" | "violet" | "sage" | "amber";
}) {
  const toneClass = {
    teal: "text-teal bg-teal/9",
    gold: "text-gold bg-gold/12",
    coral: "text-coral bg-coral/12",
    violet: "text-violet bg-violet/12",
    sage: "text-sage bg-sage/14",
    amber: "text-amber bg-amber/12",
  }[tone];

  return (
    <div className="rounded-[1.6rem] border border-teal/10 bg-parchment/48 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal/60">{label}</p>
          <p className="mt-2 font-serif text-4xl leading-none text-teal">{value}</p>
        </div>
        {Icon && (
          <span className={cn("flex size-11 items-center justify-center rounded-2xl", toneClass)}>
            <Icon className="size-5" />
          </span>
        )}
      </div>
      {helper && <p className="mt-4 text-sm leading-6 text-teal/62">{helper}</p>}
    </div>
  );
}
