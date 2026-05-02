"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  HeartHandshake,
  RefreshCw,
  ScanHeart,
  Sparkles,
} from "lucide-react";
import type { Horizon } from "@/types/horizon";
import { HorizonMap } from "@/components/horizons/horizon-map";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { getSuggestedPracticesForHorizons } from "@/data/practices";
import {
  getGrowthEdgeInterpretation,
  getLeveragePoint,
  getOpeningMapSummary,
  getPairingInsight,
  getPracticeRationale,
  getPrimaryHorizonInterpretation,
  getSecondaryHorizonInterpretation,
  getStaticUnpausedLoop,
} from "@/lib/map-interpretation";
import { cn } from "@/lib/utils";
import type { Practice } from "@/types/practice";

type ScanResult = {
  id: string;
  createdAt: string;
  relationshipType: string;
  scanMode: string;
  challenge: string;
  selectedSymptoms: string[];
  horizonScores: Record<number, number>;
  primaryHorizonIds: number[];
  secondaryHorizonIds: number[];
  growthEdgeHorizonIds: number[];
};

const scoreTone: Record<Horizon["colorTokens"]["primary"], string> = {
  teal: "bg-teal",
  gold: "bg-gold",
  coral: "bg-coral",
  violet: "bg-violet",
  sage: "bg-sage",
  amber: "bg-amber",
};

export function MyMapResults({ horizons }: { horizons: Horizon[] }) {
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("eightHorizonsLatestScan");
    if (stored) {
      try {
        setScanResult(JSON.parse(stored) as ScanResult);
      } catch {
        setScanResult(null);
      }
    }
    setLoaded(true);
  }, []);

  const horizonById = useMemo(() => new Map(horizons.map((horizon) => [horizon.id, horizon])), [horizons]);
  const selectedPrimary = scanResult?.primaryHorizonIds.map((id) => horizonById.get(id)).filter(Boolean) as Horizon[] | undefined;
  const selectedSecondary = scanResult?.secondaryHorizonIds.map((id) => horizonById.get(id)).filter(Boolean) as Horizon[] | undefined;
  const selectedGrowthEdges = scanResult?.growthEdgeHorizonIds.map((id) => horizonById.get(id)).filter(Boolean) as Horizon[] | undefined;
  const flowHorizons = scanResult
    ? [
        ...scanResult.primaryHorizonIds,
        ...scanResult.secondaryHorizonIds,
        scanResult.growthEdgeHorizonIds[0],
      ]
        .filter((id, index, all) => id && all.indexOf(id) === index)
        .map((id) => horizonById.get(id))
        .filter(Boolean) as Horizon[]
    : [];

  if (!loaded) {
    return null;
  }

  if (!scanResult) {
    return (
      <section className="relative overflow-hidden rounded-[2.75rem] border border-gold/20 bg-gradient-to-br from-white/78 via-parchment/72 to-sage/16 p-8 text-center shadow-glow sm:p-12">
        <HeartHandshake className="mx-auto size-16 text-coral" />
        <h1 className="mt-6 font-serif text-6xl leading-none text-teal">Your Relationship Map</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal/70">
          Take a Relationship Scan to generate your first map.
        </p>
        <SoftButton asChild className="mt-8">
          <Link href="/scan">
            <ScanHeart className="size-4" />
            Start a Relationship Scan
          </Link>
        </SoftButton>
      </section>
    );
  }

  const createdDate = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(scanResult.createdAt));

  const suggestions = buildSuggestions([...scanResult.primaryHorizonIds, ...scanResult.secondaryHorizonIds], horizonById);
  const primaryHorizons = selectedPrimary ?? [];
  const secondaryHorizons = selectedSecondary ?? [];
  const growthEdgeHorizons = selectedGrowthEdges ?? [];
  const activeHorizonIds = [...scanResult.primaryHorizonIds, ...scanResult.secondaryHorizonIds];
  const loopIds = [
    ...scanResult.primaryHorizonIds,
    ...scanResult.secondaryHorizonIds,
    scanResult.growthEdgeHorizonIds[0],
  ].filter((id, index, all) => id && all.indexOf(id) === index);

  return (
    <div className="space-y-8 lg:space-y-10">
      <section className="relative overflow-hidden rounded-[2.75rem] border border-gold/20 bg-gradient-to-br from-white/78 via-parchment/72 to-coral/12 p-6 shadow-glow sm:p-9 lg:p-12">
        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-gold/18 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/48 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-gold">
              <CalendarDays className="size-4" />
              Created {createdDate}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-none tracking-tight text-teal sm:text-7xl">
              Your Relationship Map
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-teal/70">
              This map is a starting point for reflection: a way to notice where this challenge may be asking for care.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SoftButton asChild variant="outline">
              <Link href="/scan">
                <RefreshCw className="size-4" />
                Rescan
              </Link>
            </SoftButton>
            <SoftButton asChild>
              <Link href="/horizons">
                <Compass className="size-4" />
                Explore Horizons
              </Link>
            </SoftButton>
          </div>
        </div>
      </section>

      <SectionCard eyebrow="Summary" title="What you brought into the scan">
        <div className="grid gap-4 lg:grid-cols-3">
          <SummaryTile label="Relationship type" value={scanResult.relationshipType} />
          <SummaryTile label="Scan mode" value={scanResult.scanMode} />
          <SummaryTile label="How to hold this" value="A provisional reflection map, not a verdict about you or the relationship." />
        </div>
        <div className="mt-4 rounded-[1.7rem] border border-teal/10 bg-white/48 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Challenge</p>
          <p className="mt-3 text-base leading-7 text-teal/72">{scanResult.challenge}</p>
        </div>
        <div className="mt-4 rounded-[1.7rem] border border-teal/10 bg-white/48 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">What you noticed</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {scanResult.selectedSymptoms.length ? (
              scanResult.selectedSymptoms.map((symptom) => (
                <span key={symptom} className="rounded-full bg-teal/8 px-3 py-1.5 text-sm font-semibold text-teal/68">
                  {symptom}
                </span>
              ))
            ) : (
              <span className="text-sm leading-6 text-teal/58">No reflection signals were recorded for this map.</span>
            )}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Interpretation"
        title="What this map is suggesting"
        description="These reflections are generated from the scan signals and horizon map. Hold them lightly and test them against lived experience."
      >
        <p className="rounded-3xl border border-teal/10 bg-parchment/52 p-5 text-base leading-8 text-teal/72">
          {getOpeningMapSummary({
            challenge: scanResult.challenge,
            primaryHorizons,
            selectedSignals: scanResult.selectedSymptoms,
          })}
        </p>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-3">
        <InterpretationPanel
          eyebrow="Tend first"
          title="Horizons to tend first"
          horizons={primaryHorizons}
          tone="gold"
          getText={getPrimaryHorizonInterpretation}
        />
        <InterpretationPanel
          eyebrow="Amplifiers"
          title="Possible supporting patterns"
          horizons={secondaryHorizons}
          tone="coral"
          getText={getSecondaryHorizonInterpretation}
        />
        <InterpretationPanel
          eyebrow="Strengthen gently"
          title="Gentle growth edges"
          horizons={growthEdgeHorizons}
          tone="teal"
          getText={getGrowthEdgeInterpretation}
        />
      </div>

      <SectionCard eyebrow="Pattern Insight" title="A possible pattern to notice">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <p className="rounded-3xl border border-teal/10 bg-white/48 p-5 text-base leading-8 text-teal/72">
            {getPairingInsight(scanResult.primaryHorizonIds, scanResult.secondaryHorizonIds)}
          </p>
          <div className="rounded-3xl border border-gold/18 bg-gold/8 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Where to begin</p>
            <p className="mt-3 text-base leading-8 text-teal/72">{getLeveragePoint(scanResult.primaryHorizonIds, scanResult.secondaryHorizonIds)}</p>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
        <SectionCard eyebrow="Visual map" title="Eight horizons at a glance">
          <HorizonMap
            horizons={horizons}
            highlights={{
              primaryHorizonIds: scanResult.primaryHorizonIds,
              secondaryHorizonIds: scanResult.secondaryHorizonIds,
              growthEdgeHorizonIds: scanResult.growthEdgeHorizonIds,
            }}
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <LegendItem label="Primary Horizons" className="border-gold/45 bg-gold/12" />
            <LegendItem label="Secondary Horizons" className="border-coral/40 bg-coral/10" />
            <LegendItem label="Growth Edges" className="border-dashed border-teal/35 bg-teal/7" />
          </div>
        </SectionCard>

        <SectionCard eyebrow="How to use this" title="Read it softly">
          <p className="rounded-3xl border border-teal/10 bg-white/48 p-5 text-base leading-8 text-teal/70">
            Let the map help you ask better questions. Try one small practice before trying to solve the whole
            pattern. If something feels off, treat that as useful information and look from another horizon.
          </p>
          <SoftButton asChild variant="outline" className="mt-5 w-full bg-white/60">
            <Link href="/scan">
              <RefreshCw className="size-4" />
              Revisit the scan
            </Link>
          </SoftButton>
        </SectionCard>
      </div>

      <SectionCard eyebrow="Signals" title="How strongly each horizon showed up">
        <div className="grid gap-2.5">
          {horizons.map((horizon) => {
            const score = scanResult.horizonScores[horizon.id] ?? 0;

            return (
              <Link
                key={horizon.slug}
                href={`/horizons/${horizon.slug}`}
                className="grid gap-3 rounded-[1.25rem] border border-teal/10 bg-white/50 p-4 transition hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:grid-cols-[14rem_minmax(0,1fr)_4rem] md:items-center"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Horizon {horizon.id}</p>
                  <p className="font-serif text-2xl text-teal">{horizon.name}</p>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-teal/8">
                  <div className={cn("h-full rounded-full", scoreTone[horizon.colorTokens.primary])} style={{ width: `${score * 10}%` }} />
                </div>
                <p className="font-serif text-3xl leading-none text-teal">{score}<span className="text-base text-teal/45">/10</span></p>
              </Link>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard eyebrow="Unpaused View" title="A possible flow of influence">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {flowHorizons.map((horizon, index) => (
            <div key={horizon.slug} className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <Link
                href={`/horizons/${horizon.slug}`}
                className="rounded-[1.4rem] border border-teal/10 bg-white/52 px-5 py-4 text-center shadow-sm transition hover:bg-white/80"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Horizon {horizon.id}</p>
                <p className="font-serif text-2xl text-teal">{horizon.name}</p>
              </Link>
              {index < flowHorizons.length - 1 && <ArrowRight className="mx-auto size-5 shrink-0 text-coral lg:mx-0" />}
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-3xl border border-teal/10 bg-parchment/52 p-5 text-base leading-8 text-teal/70">
          {getStaticUnpausedLoop(loopIds)} This is not a fixed chain of cause and effect. It is one possible way
          these horizons may be influencing each other.
        </p>
      </SectionCard>

      <SectionCard eyebrow="Practice" title="Suggested Practices">
        <div className="mb-5 rounded-[1.5rem] border border-gold/18 bg-gold/8 p-4 text-sm leading-7 text-teal/70">
          Try one small practice before trying to solve the whole pattern. Afterward, reflect on what changed.
          <Link href="/journal" className="ml-2 font-bold text-coral underline-offset-4 hover:underline">
            Open Journal
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {suggestions.map(({ horizon, practice }) => (
            <article key={practice.id} className="rounded-[1.8rem] border border-teal/10 bg-white/54 p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/78 hover:shadow-card">
              <div className="flex items-start justify-between gap-4">
                <Sparkles className="size-5 text-gold" />
                <span className="rounded-full bg-teal/8 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal/62">
                  {practice.mode}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl leading-tight text-teal">{practice.title}</h3>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-gold">
                {horizon.name} · {practice.duration}
              </p>
              <p className="mt-3 text-sm leading-7 text-teal/68">{practice.summary}</p>
              <p className="mt-3 rounded-2xl bg-parchment/58 px-4 py-3 text-sm leading-6 text-teal/66">
                {getPracticeRationale(practice, activeHorizonIds)}
              </p>
              <SoftButton asChild variant="outline" className="mt-5 w-full bg-white/56">
                <Link href={`/practices/${practice.slug}`}>
                  Open Practice <ArrowRight className="size-4" />
                </Link>
              </SoftButton>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.6rem] border border-teal/10 bg-white/48 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{label}</p>
      <p className="mt-3 text-base font-semibold leading-7 text-teal/72">{value}</p>
    </div>
  );
}

function LegendItem({ label, className }: { label: string; className: string }) {
  return (
    <div className={cn("rounded-2xl border px-4 py-3 text-sm font-semibold text-teal/70", className)}>
      {label}
    </div>
  );
}

function InterpretationPanel({
  eyebrow,
  title,
  horizons,
  tone,
  getText,
}: {
  eyebrow: string;
  title: string;
  horizons: Horizon[];
  tone: "gold" | "coral" | "teal";
  getText: (horizon: Horizon) => string;
}) {
  const toneClass = {
    gold: "border-gold/28 bg-gold/8",
    coral: "border-coral/24 bg-coral/8",
    teal: "border-teal/16 bg-teal/7",
  }[tone];

  return (
    <section className={cn("rounded-[2rem] border p-5 shadow-card sm:p-6", toneClass)}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight text-teal">{title}</h2>
      <div className="mt-5 space-y-3">
        {horizons.map((horizon) => (
          <Link
            key={horizon.slug}
            href={`/horizons/${horizon.slug}`}
            className="block rounded-3xl border border-teal/10 bg-white/54 p-5 transition hover:bg-white/82 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Horizon {horizon.id}</p>
            <h3 className="mt-1 font-serif text-2xl leading-tight text-teal">{horizon.name}</h3>
            <p className="mt-3 text-sm leading-7 text-teal/68">{getText(horizon)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ResultPanel({ title, horizons, tone }: { title: string; horizons: Horizon[]; tone: "gold" | "coral" | "teal" }) {
  const toneClass = {
    gold: "border-gold/30 bg-gold/10",
    coral: "border-coral/30 bg-coral/10",
    teal: "border-teal/20 bg-teal/8",
  }[tone];

  return (
    <div className={cn("rounded-[1.7rem] border p-5", toneClass)}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{title}</p>
      <div className="mt-4 space-y-2">
        {horizons.map((horizon) => (
          <Link
            key={horizon.slug}
            href={`/horizons/${horizon.slug}`}
            className="flex items-center justify-between rounded-2xl border border-teal/10 bg-white/58 px-4 py-3 text-sm font-semibold text-teal/72 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>
              <span className="mr-2 text-gold">{horizon.id}</span>
              {horizon.name}
            </span>
            <ArrowRight className="size-4" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function buildSuggestions(ids: number[], horizonById: Map<number, Horizon>): Array<{ horizon: Horizon; practice: Practice }> {
  return getSuggestedPracticesForHorizons(ids, 6).flatMap((practice) => {
    const horizon = practice.horizonIds.map((id) => horizonById.get(id)).find(Boolean);
    return horizon ? [{ horizon, practice }] : [];
  });
}
