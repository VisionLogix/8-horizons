"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { PracticeCard } from "@/components/practices/practice-card";
import type { Horizon } from "@/types/horizon";
import type { Practice, PracticeIntensity, PracticeMode, PracticeType } from "@/types/practice";

type PracticeCollection = {
  id: string;
  title: string;
  summary: string;
  practiceSlugs: string[];
};

const modes: Array<"All" | PracticeMode> = ["All", "Solo", "Together", "Either"];
const intensities: Array<"All" | PracticeIntensity> = ["All", "Light", "Standard", "Deep", "Professional Support"];
const types: Array<"All" | PracticeType> = ["All", "Reflection", "Conversation", "Ritual", "Somatic", "Planning", "Repair", "Assessment", "Support Pathway"];

export function PracticeLibrary({
  practices,
  horizons,
  collections,
}: {
  practices: Practice[];
  horizons: Horizon[];
  collections: PracticeCollection[];
}) {
  const [horizonFilter, setHorizonFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState<(typeof modes)[number]>("All");
  const [intensityFilter, setIntensityFilter] = useState<(typeof intensities)[number]>("All");
  const [typeFilter, setTypeFilter] = useState<(typeof types)[number]>("All");
  const [query, setQuery] = useState("");
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [completedPracticeSlugs, setCompletedPracticeSlugs] = useState<Set<string>>(new Set());

  const practiceBySlug = useMemo(() => new Map(practices.map((practice) => [practice.slug, practice])), [practices]);
  const activeCollection = collections.find((collection) => collection.id === activeCollectionId);
  const activeCollectionSlugs = new Set(activeCollection?.practiceSlugs ?? []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("eightHorizonsPracticeCompletions");
      const completions = stored ? (JSON.parse(stored) as Array<{ slug?: string }>) : [];
      setCompletedPracticeSlugs(new Set(completions.map((completion) => completion.slug).filter(Boolean) as string[]));
    } catch {
      setCompletedPracticeSlugs(new Set());
    }
  }, []);

  const filteredPractices = practices.filter((practice) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesCollection = !activeCollection || activeCollectionSlugs.has(practice.slug);
    const matchesHorizon = horizonFilter === "All" || practice.horizonIds.includes(Number(horizonFilter));
    const matchesMode = modeFilter === "All" || practice.mode === modeFilter;
    const matchesIntensity = intensityFilter === "All" || practice.intensity === intensityFilter;
    const matchesType = typeFilter === "All" || practice.type === typeFilter;
    const searchable = [practice.title, practice.summary, ...practice.recommendedFor].join(" ").toLowerCase();
    const matchesSearch = !normalizedQuery || searchable.includes(normalizedQuery);

    return matchesCollection && matchesHorizon && matchesMode && matchesIntensity && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-7">
      <SectionCard eyebrow="Filter" title="Find a fitting practice" description="Start broad, then narrow by horizon, mode, depth, or relational need.">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_repeat(4,minmax(0,1fr))]">
          <label className="relative block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-gold">Search</span>
            <Search className="pointer-events-none absolute bottom-3.5 left-4 size-4 text-teal/42" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveCollectionId(null);
              }}
              placeholder="Title, theme, or need"
              className="h-12 w-full rounded-full border border-teal/12 bg-white/64 pl-11 pr-4 text-sm font-semibold text-teal outline-none transition placeholder:text-teal/38 focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
            />
          </label>
          <FilterSelect
            label="Horizon"
            value={horizonFilter}
            onChange={(value) => {
              setHorizonFilter(value);
              setActiveCollectionId(null);
            }}
          >
            <option value="All">All horizons</option>
            {horizons.map((horizon) => (
              <option key={horizon.id} value={horizon.id}>
                H{horizon.id} {horizon.name}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect
            label="Mode"
            value={modeFilter}
            onChange={(value) => {
              setModeFilter(value as (typeof modes)[number]);
              setActiveCollectionId(null);
            }}
          >
            {modes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect
            label="Intensity"
            value={intensityFilter}
            onChange={(value) => {
              setIntensityFilter(value as (typeof intensities)[number]);
              setActiveCollectionId(null);
            }}
          >
            {intensities.map((intensity) => (
              <option key={intensity} value={intensity}>
                {intensity}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect
            label="Type"
            value={typeFilter}
            onChange={(value) => {
              setTypeFilter(value as (typeof types)[number]);
              setActiveCollectionId(null);
            }}
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </FilterSelect>
        </div>
      </SectionCard>

      <SectionCard eyebrow="Collections" title="Suggested Collections" description="A few gentle paths into the library when you know the felt territory but not the exact practice.">
        <div className="grid gap-4 lg:grid-cols-2">
          {collections.map((collection) => {
            const collectionPractices = collection.practiceSlugs
              .map((slug) => practiceBySlug.get(slug))
              .filter(Boolean) as Practice[];

            return (
              <article key={collection.id} className="rounded-[1.75rem] border border-teal/10 bg-white/48 p-5">
                <h2 className="font-serif text-2xl leading-tight text-teal">{collection.title}</h2>
                <p className="mt-2 text-sm leading-7 text-teal/66">{collection.summary}</p>
                <div className="mt-4 grid gap-2">
                  {collectionPractices.slice(0, 5).map((practice) => (
                    <Link
                      key={practice.slug}
                      href={`/practices/${practice.slug}`}
                      className="flex items-center justify-between rounded-2xl border border-teal/10 bg-white/58 px-4 py-3 text-sm font-semibold text-teal/72 transition hover:bg-white/86 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {practice.title}
                      <ArrowRight className="size-4" />
                    </Link>
                  ))}
                </div>
                <SoftButton
                  variant="ghost"
                  className="mt-4 px-0 text-coral hover:bg-transparent"
                  onClick={() => {
                    setActiveCollectionId(collection.id);
                    setQuery("");
                    setHorizonFilter("All");
                    setModeFilter("All");
                    setIntensityFilter("All");
                    setTypeFilter("All");
                  }}
                >
                  View matching practices
                  <ArrowRight className="size-4" />
                </SoftButton>
              </article>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard
        eyebrow="Library"
        title={activeCollection ? activeCollection.title : `${filteredPractices.length} Practices`}
        description={activeCollection?.summary}
        action={
          activeCollection ? (
            <SoftButton variant="outline" onClick={() => setActiveCollectionId(null)} className="bg-white/60">
              Clear collection
            </SoftButton>
          ) : null
        }
      >
        {filteredPractices.length ? (
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {filteredPractices.map((practice) => (
              <PracticeCard key={practice.id} practice={practice} horizons={horizons} completed={completedPracticeSlugs.has(practice.slug)} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.75rem] border border-teal/10 bg-parchment/58 p-8 text-center">
            <p className="font-serif text-3xl text-teal">No practices match those filters yet.</p>
            <p className="mt-3 text-base leading-7 text-teal/66">Try broadening your search.</p>
          </div>
        )}
      </SectionCard>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-gold">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-full border border-teal/12 bg-white/64 px-4 text-sm font-semibold text-teal outline-none transition focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
      >
        {children}
      </select>
    </label>
  );
}
