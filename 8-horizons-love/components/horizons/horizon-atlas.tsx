"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Compass, Pause, Play } from "lucide-react";
import type { Horizon, HorizonQuadrant } from "@/types/horizon";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { cn } from "@/lib/utils";

type AtlasFilter = "All" | Extract<HorizonQuadrant, "Being" | "Doing" | "Being Together" | "Doing Together">;

const filters: AtlasFilter[] = ["All", "Being", "Doing", "Being Together", "Doing Together"];

const quadrantOrder: Exclude<AtlasFilter, "All">[] = ["Being", "Being Together", "Doing", "Doing Together"];

const cardTone: Record<Horizon["colorTokens"]["primary"], string> = {
  teal: "from-teal/12 via-white/45 to-white/25",
  gold: "from-gold/14 via-white/45 to-white/25",
  coral: "from-coral/14 via-white/45 to-white/25",
  violet: "from-violet/14 via-white/45 to-white/25",
  sage: "from-sage/16 via-white/45 to-white/25",
  amber: "from-amber/14 via-white/45 to-white/25",
};

export function HorizonAtlas({ horizons }: { horizons: Horizon[] }) {
  const [activeFilter, setActiveFilter] = useState<AtlasFilter>("All");
  const visibleGroups =
    activeFilter === "All"
      ? quadrantOrder.map((quadrant) => ({
          quadrant,
          horizons: horizons.filter((horizon) => horizon.quadrant === quadrant),
        }))
      : [
          {
            quadrant: activeFilter,
            horizons: horizons.filter((horizon) => horizon.quadrant === activeFilter),
          },
        ];

  return (
    <div className="space-y-7">
      <div className="flex gap-2 overflow-x-auto rounded-[1.6rem] border border-teal/10 bg-white/56 p-2 shadow-sm backdrop-blur">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2.5 text-sm font-bold text-teal/62 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              "hover:bg-white/65 hover:text-teal",
              activeFilter === filter && "bg-teal text-parchment shadow-sm hover:bg-teal hover:text-parchment",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {visibleGroups.map((group) => (
        <section key={group.quadrant} className="space-y-4">
          {activeFilter === "All" && (
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Quadrant</p>
                <h2 className="mt-1 font-serif text-4xl text-teal">{group.quadrant}</h2>
              </div>
              <p className="hidden max-w-md text-right text-sm leading-6 text-teal/58 sm:block">
                A distinct perspective on how relationship becomes visible, felt, practiced, or shaped.
              </p>
            </div>
          )}
          <div className="grid gap-5 lg:grid-cols-2">
            {group.horizons.map((horizon) => (
              <HorizonAtlasCard key={horizon.slug} horizon={horizon} />
            ))}
          </div>
        </section>
      ))}

      <SectionCard className="bg-gradient-to-br from-white/58 via-parchment/45 to-gold/10">
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr_auto] lg:items-center">
          <div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/12 text-gold">
              <Pause className="size-6" />
            </div>
            <h2 className="mt-4 font-serif text-3xl text-teal">Paused View</h2>
            <p className="mt-2 text-sm leading-7 text-teal/68">Locate what is happening.</p>
          </div>
          <div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-coral/12 text-coral">
              <Play className="size-6" />
            </div>
            <h2 className="mt-4 font-serif text-3xl text-teal">Unpaused View</h2>
            <p className="mt-2 text-sm leading-7 text-teal/68">Trace how horizons influence each other.</p>
          </div>
          <div className="rounded-[1.6rem] border border-teal/10 bg-white/52 p-5 text-sm leading-7 text-teal/70 lg:max-w-sm">
            The horizons are not separate realities. They are eight perspectives on one living relationship.
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function HorizonAtlasCard({ horizon }: { horizon: Horizon }) {
  const factorPreview = getHorizonPreviewFactors(horizon);
  const healthPreview = horizon.signsOfHealth.slice(0, 3);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-teal/10 bg-gradient-to-br p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-6",
        cardTone[horizon.colorTokens.primary],
      )}
    >
      <div className="absolute -right-14 -top-14 size-36 rounded-full bg-white/30 blur-2xl" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <span className="font-serif text-6xl leading-none text-teal/14">{String(horizon.id).padStart(2, "0")}</span>
          <Link
            href={`/horizons/${horizon.slug}`}
            className="flex size-11 items-center justify-center rounded-full border border-teal/10 bg-white/58 text-teal shadow-sm transition group-hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={`Explore ${horizon.name}`}
          >
            <ChevronRight className="size-5" />
          </Link>
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{horizon.quadrant}</p>
          <h3 className="mt-2 font-serif text-3xl leading-tight text-teal sm:text-4xl">{horizon.name}</h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-teal/52">{horizon.subtitle}</p>
          <p className="mt-4 text-base leading-7 text-teal/72">{horizon.essence || horizon.summary}</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {!!factorPreview.length && (
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-coral">
                <Compass className="size-3.5" />
                Key factors
              </p>
              <ul className="mt-3 max-h-40 space-y-2 overflow-hidden">
                {factorPreview.map((factor) => (
                  <li key={factor} className="line-clamp-2 rounded-2xl bg-white/46 px-3 py-2 text-sm leading-5 text-teal/70">
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!!healthPreview.length && (
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sage">
              <CheckCircle2 className="size-3.5" />
              Signs of health
            </p>
            <ul className="mt-3 space-y-2">
              {healthPreview.map((sign) => (
                <li key={sign} className="rounded-2xl bg-white/46 px-3 py-2 text-sm leading-5 text-teal/70">
                  {sign}
                </li>
              ))}
            </ul>
          </div>
          )}
        </div>

        <div className="mt-6 flex-1" />

        <SoftButton asChild variant="outline" className="mt-6 w-full bg-white/56">
          <Link href={`/horizons/${horizon.slug}`}>
            Explore Horizon <ArrowRight className="size-4" />
          </Link>
        </SoftButton>
      </div>
    </article>
  );
}

function getHorizonPreviewFactors(horizon: Horizon) {
  const source = getFirstArray(horizon, ["keyFactors", "commonFactors", "keyConcepts"]);

  return source
    .map(getPreviewFactorLabel)
    .filter((label): label is string => Boolean(label))
    .filter(isShortPreviewLabel)
    .slice(0, 5);
}

function getFirstArray(horizon: Horizon, keys: string[]) {
  const record = horizon as unknown as Record<string, unknown>;

  for (const key of keys) {
    const value = record[key];
    if (Array.isArray(value) && value.length > 0) {
      return value;
    }
  }

  return [];
}

function getPreviewFactorLabel(item: unknown) {
  if (typeof item === "string") {
    return item.trim();
  }

  if (!item || typeof item !== "object") {
    return null;
  }

  const record = item as Record<string, unknown>;
  const label = record.name ?? record.title ?? record.label;
  return typeof label === "string" ? label.trim() : null;
}

function isShortPreviewLabel(label: string) {
  const wordCount = label.split(/\s+/).filter(Boolean).length;
  return label.length <= 120 && wordCount <= 12 && !/[.!?]\s/.test(label);
}
