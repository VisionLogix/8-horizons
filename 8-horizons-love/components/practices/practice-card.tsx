import Link from "next/link";
import { ArrowRight, Clock3, Flower2 } from "lucide-react";
import type { Horizon } from "@/types/horizon";
import type { Practice } from "@/types/practice";
import { SoftButton } from "@/components/layout/soft-button";

export function PracticeCard({
  practice,
  horizons,
  completed = false,
}: {
  practice: Practice;
  horizons: Horizon[];
  completed?: boolean;
}) {
  const relatedHorizons = practice.horizonIds
    .map((id) => horizons.find((horizon) => horizon.id === id))
    .filter(Boolean) as Horizon[];

  return (
    <article className="flex min-h-[24rem] flex-col rounded-[1.85rem] border border-teal/10 bg-white/58 p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/82 hover:shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-sage/14 text-teal">
          <Flower2 className="size-5" />
        </div>
        <div className="flex flex-col items-end gap-2">
          {completed && (
            <span className="rounded-full bg-sage/18 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal">
              Completed
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">
            <Clock3 className="size-3.5" />
            {practice.duration}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {relatedHorizons.map((horizon) => (
          <Link
            key={horizon.id}
            href={`/horizons/${horizon.slug}`}
            className="rounded-full bg-teal/8 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal/66 transition hover:bg-teal/12 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            H{horizon.id} {horizon.name}
          </Link>
        ))}
      </div>

      <h2 className="mt-4 font-serif text-2xl leading-tight text-teal">{practice.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.14em]">
        <span className="rounded-full bg-coral/10 px-3 py-1 text-coral">{practice.type}</span>
        <span className="rounded-full bg-teal/8 px-3 py-1 text-teal/64">{practice.mode}</span>
        <span className="rounded-full bg-sage/14 px-3 py-1 text-teal/62">{practice.intensity}</span>
      </div>

      <p className="mt-4 text-sm leading-7 text-teal/68">{practice.summary}</p>

      {!!practice.recommendedFor.length && (
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Recommended for</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {practice.recommendedFor.slice(0, 3).map((item) => (
              <span key={item} className="rounded-full border border-teal/10 bg-white/56 px-3 py-1 text-xs font-semibold text-teal/64">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      <SoftButton asChild variant="outline" className="mt-auto w-full bg-white/60">
        <Link href={`/practices/${practice.slug}`}>
          Open Practice
          <ArrowRight className="size-4" />
        </Link>
      </SoftButton>
    </article>
  );
}
