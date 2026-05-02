"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { BookOpenText, CalendarDays, Edit3, Search, Sparkles, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { readJournalEntries, writeJournalEntries } from "@/lib/journal-storage";
import { cn } from "@/lib/utils";
import type { Horizon } from "@/types/horizon";
import type { JournalEntry, JournalMood, JournalRelationshipContext } from "@/types/journal";
import type { Practice } from "@/types/practice";

type DraftEntry = {
  title: string;
  body: string;
  relatedHorizonIds: number[];
  relatedPracticeSlug: string;
  mood: "" | JournalMood;
  relationshipContext: "" | JournalRelationshipContext;
};

const emptyDraft: DraftEntry = {
  title: "",
  body: "",
  relatedHorizonIds: [],
  relatedPracticeSlug: "",
  mood: "",
  relationshipContext: "",
};

const moods: JournalMood[] = ["Clear", "Tender", "Activated", "Hopeful", "Confused", "Grateful", "Heavy"];
const contexts: JournalRelationshipContext[] = ["Romantic partnership", "Family", "Friendship", "Work", "Self-reflection", "Other"];

const prompts = [
  "What am I feeling that I have not yet named?",
  "What pattern keeps repeating?",
  "Where did we feel connected today?",
  "What behavior would help rebuild trust?",
  "What condition outside the relationship is shaping us right now?",
  "What practice felt most useful?",
  "What changed after I paused before reacting?",
  "What horizon needs gentle attention next?",
];

export function JournalWorkspace({
  horizons,
  practices,
}: {
  horizons: Horizon[];
  practices: Practice[];
}) {
  const searchParams = useSearchParams();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [draft, setDraft] = useState<DraftEntry>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [horizonFilter, setHorizonFilter] = useState("All");
  const [moodFilter, setMoodFilter] = useState<"All" | JournalMood>("All");
  const [contextFilter, setContextFilter] = useState<"All" | JournalRelationshipContext>("All");
  const [query, setQuery] = useState("");
  const [arrivalPrompt, setArrivalPrompt] = useState<string | null>(null);

  const horizonBySlug = useMemo(() => new Map(horizons.map((horizon) => [horizon.slug, horizon])), [horizons]);
  const horizonById = useMemo(() => new Map(horizons.map((horizon) => [horizon.id, horizon])), [horizons]);
  const practiceBySlug = useMemo(() => new Map(practices.map((practice) => [practice.slug, practice])), [practices]);

  useEffect(() => {
    setEntries(readJournalEntries().sort(sortByUpdatedDate));
    setLoaded(true);
  }, []);

  useEffect(() => {
    const horizonParam = searchParams.get("horizon");
    const practiceSlug = searchParams.get("practice");
    const horizon = horizonParam ? horizonBySlug.get(horizonParam) ?? horizons.find((candidate) => String(candidate.id) === horizonParam) : undefined;
    const practice = practiceSlug ? practiceBySlug.get(practiceSlug) : undefined;

    if (!horizon && !practice) {
      return;
    }

    const prompt = practice
      ? "What did you notice after this practice?"
      : horizon
        ? "What is this horizon asking for right now?"
        : "";
    setArrivalPrompt(prompt || null);

    setDraft((current) => {
      const relatedHorizonIds = new Set(current.relatedHorizonIds);
      if (horizon) {
        relatedHorizonIds.add(horizon.id);
      }
      practice?.horizonIds.forEach((id) => relatedHorizonIds.add(id));

      return {
        ...current,
        relatedHorizonIds: Array.from(relatedHorizonIds).sort((a, b) => a - b),
        relatedPracticeSlug: practice?.slug ?? current.relatedPracticeSlug,
        title: current.title || (practice ? `Reflection on ${practice.title}` : horizon ? `Reflection on ${horizon.name}` : ""),
        body: current.body.trim() || !prompt ? current.body : `${prompt}\n`,
      };
    });
  }, [horizonBySlug, horizons, practiceBySlug, searchParams]);

  const filteredEntries = entries.filter((entry) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesHorizon = horizonFilter === "All" || entry.relatedHorizonIds.includes(Number(horizonFilter));
    const matchesMood = moodFilter === "All" || entry.mood === moodFilter;
    const matchesContext = contextFilter === "All" || entry.relationshipContext === contextFilter;
    const searchable = [entry.title, entry.body, entry.mood, entry.relationshipContext, ...(entry.tags ?? [])].join(" ").toLowerCase();
    const matchesSearch = !normalizedQuery || searchable.includes(normalizedQuery);

    return matchesHorizon && matchesMood && matchesContext && matchesSearch;
  });

  function persist(nextEntries: JournalEntry[]) {
    const sortedEntries = nextEntries.sort(sortByUpdatedDate);
    setEntries(sortedEntries);
    writeJournalEntries(sortedEntries);
  }

  function saveEntry() {
    const body = draft.body.trim();
    if (!body) {
      return;
    }

    const now = new Date().toISOString();
    if (editingId) {
      persist(entries.map((entry) => (entry.id === editingId ? toEntry(draft, entry.id, entry.createdAt, now) : entry)));
    } else {
      persist([toEntry(draft, crypto.randomUUID(), now, now), ...entries]);
    }

    setDraft(emptyDraft);
    setEditingId(null);
  }

  function editEntry(entry: JournalEntry) {
    setEditingId(entry.id);
    setDraft({
      title: entry.title ?? "",
      body: entry.body,
      relatedHorizonIds: entry.relatedHorizonIds,
      relatedPracticeSlug: entry.relatedPracticeSlug ?? "",
      mood: entry.mood ?? "",
      relationshipContext: entry.relationshipContext ?? "",
    });
  }

  function deleteEntry(entry: JournalEntry) {
    if (!confirm("Delete this reflection?")) {
      return;
    }

    persist(entries.filter((candidate) => candidate.id !== entry.id));
    if (editingId === entry.id) {
      setDraft(emptyDraft);
      setEditingId(null);
    }
  }

  function addPrompt(prompt: string) {
    setDraft((current) => ({
      ...current,
      body: current.body.trim() ? `${current.body.trim()}\n\n${prompt}\n` : `${prompt}\n`,
    }));
  }

  if (!loaded) {
    return null;
  }

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Private reflections"
        title="Journal"
        description="A private place to reflect on what you are noticing, practicing, and learning."
      >
        <p className="max-w-3xl text-base leading-8 text-teal/68">
          Reflection helps turn insight into integration. Use this space to track what is changing across the horizons of your relationship.
        </p>
      </PageHeader>

      {arrivalPrompt && (
        <div className="rounded-[1.75rem] border border-gold/18 bg-gold/8 p-5 text-base leading-7 text-teal/72 shadow-sm">
          <span className="font-bold text-gold">Reflection prompt:</span> {arrivalPrompt}
        </div>
      )}

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_24rem] xl:items-start">
        <main className="space-y-7">
          <SectionCard
            eyebrow={editingId ? "Editing" : "New Reflection"}
            title={editingId ? "Update this entry" : "Begin with one honest sentence"}
            description="Keep it simple. Name what you notice before trying to solve it."
          >
            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-gold">Optional title</span>
                <input
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  className="h-12 w-full rounded-2xl border border-teal/12 bg-white/62 px-4 text-sm font-semibold text-teal outline-none transition placeholder:text-teal/38 focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
                  placeholder="A short name for this reflection"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-gold">Reflection</span>
                <textarea
                  value={draft.body}
                  onChange={(event) => setDraft({ ...draft, body: event.target.value })}
                  rows={8}
                  className="w-full rounded-[1.5rem] border border-teal/12 bg-white/62 px-4 py-4 text-base leading-7 text-teal outline-none transition placeholder:text-teal/38 focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
                  placeholder="What are you noticing, feeling, practicing, or learning?"
                />
              </label>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">Related horizons</p>
                <div className="flex flex-wrap gap-2">
                  {horizons.map((horizon) => {
                    const selected = draft.relatedHorizonIds.includes(horizon.id);
                    return (
                      <button
                        key={horizon.id}
                        type="button"
                        onClick={() => setDraft({ ...draft, relatedHorizonIds: toggleId(draft.relatedHorizonIds, horizon.id) })}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                          selected ? "border-teal bg-teal text-parchment" : "border-teal/10 bg-white/58 text-teal/68 hover:bg-white/85",
                        )}
                      >
                        H{horizon.id} {horizon.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <SelectField label="Mood" value={draft.mood} onChange={(value) => setDraft({ ...draft, mood: value as "" | JournalMood })}>
                  <option value="">Choose mood</option>
                  {moods.map((mood) => <option key={mood} value={mood}>{mood}</option>)}
                </SelectField>
                <SelectField
                  label="Relationship context"
                  value={draft.relationshipContext}
                  onChange={(value) => setDraft({ ...draft, relationshipContext: value as "" | JournalRelationshipContext })}
                >
                  <option value="">Choose context</option>
                  {contexts.map((context) => <option key={context} value={context}>{context}</option>)}
                </SelectField>
                <SelectField
                  label="Related practice"
                  value={draft.relatedPracticeSlug}
                  onChange={(value) => setDraft({ ...draft, relatedPracticeSlug: value })}
                >
                  <option value="">No practice</option>
                  {practices.map((practice) => <option key={practice.slug} value={practice.slug}>{practice.title}</option>)}
                </SelectField>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <SoftButton type="button" onClick={saveEntry} disabled={!draft.body.trim()}>
                  <BookOpenText className="size-4" />
                  {editingId ? "Save Changes" : "Save Entry"}
                </SoftButton>
                {editingId && (
                  <SoftButton
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setDraft(emptyDraft);
                      setEditingId(null);
                    }}
                  >
                    Cancel edit
                  </SoftButton>
                )}
              </div>
            </div>
          </SectionCard>

          <SectionCard eyebrow="Prompts" title="Suggested Reflection Prompts">
            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => addPrompt(prompt)}
                  className="rounded-full border border-teal/10 bg-white/58 px-4 py-2 text-sm font-semibold text-teal/68 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard eyebrow="Entries" title="Saved Reflections">
            {entries.length ? (
              <div className="space-y-4">
                {filteredEntries.length ? (
                  filteredEntries.map((entry) => (
                    <JournalEntryCard
                      key={entry.id}
                      entry={entry}
                      horizons={entry.relatedHorizonIds.map((id) => horizonById.get(id)).filter(Boolean) as Horizon[]}
                      practice={entry.relatedPracticeSlug ? practiceBySlug.get(entry.relatedPracticeSlug) : undefined}
                      onEdit={() => editEntry(entry)}
                      onDelete={() => deleteEntry(entry)}
                    />
                  ))
                ) : (
                  <div className="rounded-[1.75rem] border border-teal/10 bg-parchment/58 p-8 text-center">
                    <p className="font-serif text-3xl text-teal">No reflections match those filters.</p>
                    <p className="mt-3 text-base leading-7 text-teal/66">Try broadening your search.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-teal/10 bg-parchment/58 p-8 text-center">
                <Sparkles className="mx-auto size-10 text-gold" />
                <p className="mt-4 font-serif text-3xl text-teal">No reflections yet.</p>
                <p className="mt-3 text-base leading-7 text-teal/66">Begin with one honest sentence about what you are noticing.</p>
              </div>
            )}
          </SectionCard>
        </main>

        <aside className="space-y-5 xl:sticky xl:top-28 xl:self-start">
          <SectionCard eyebrow="Filter" title="Find reflections">
            <div className="space-y-4">
              <label className="relative block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-gold">Search</span>
                <Search className="pointer-events-none absolute bottom-3.5 left-4 size-4 text-teal/42" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search entries"
                  className="h-12 w-full rounded-full border border-teal/12 bg-white/64 pl-11 pr-4 text-sm font-semibold text-teal outline-none transition placeholder:text-teal/38 focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
                />
              </label>
              <SelectField label="Horizon" value={horizonFilter} onChange={setHorizonFilter}>
                <option value="All">All horizons</option>
                {horizons.map((horizon) => <option key={horizon.id} value={horizon.id}>H{horizon.id} {horizon.name}</option>)}
              </SelectField>
              <SelectField label="Mood" value={moodFilter} onChange={(value) => setMoodFilter(value as "All" | JournalMood)}>
                <option value="All">All moods</option>
                {moods.map((mood) => <option key={mood} value={mood}>{mood}</option>)}
              </SelectField>
              <SelectField label="Context" value={contextFilter} onChange={(value) => setContextFilter(value as "All" | JournalRelationshipContext)}>
                <option value="All">All contexts</option>
                {contexts.map((context) => <option key={context} value={context}>{context}</option>)}
              </SelectField>
            </div>
          </SectionCard>
        </aside>
      </div>
    </div>
  );
}

function JournalEntryCard({
  entry,
  horizons,
  practice,
  onEdit,
  onDelete,
}: {
  entry: JournalEntry;
  horizons: Horizon[];
  practice?: Practice;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const previewTitle = entry.title || entry.body.split("\n").find(Boolean)?.slice(0, 72) || "Untitled reflection";

  return (
    <article className="rounded-[1.85rem] border border-teal/10 bg-white/56 p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            <CalendarDays className="size-4" />
            {formatDate(entry.updatedAt)}
          </p>
          <h3 className="mt-3 font-serif text-3xl leading-tight text-teal">{previewTitle}</h3>
        </div>
        <div className="flex gap-2">
          <SoftButton type="button" variant="outline" onClick={onEdit} className="bg-white/60">
            <Edit3 className="size-4" />
            Edit
          </SoftButton>
          <SoftButton type="button" variant="ghost" onClick={onDelete} className="text-coral hover:bg-coral/8">
            <Trash2 className="size-4" />
            Delete
          </SoftButton>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {horizons.map((horizon) => (
          <Link key={horizon.id} href={`/horizons/${horizon.slug}`} className="rounded-full bg-teal/8 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal/66">
            H{horizon.id} {horizon.name}
          </Link>
        ))}
        {entry.mood && <span className="rounded-full bg-gold/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">{entry.mood}</span>}
        {entry.relationshipContext && <span className="rounded-full bg-sage/14 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal/62">{entry.relationshipContext}</span>}
        {practice && (
          <Link href={`/practices/${practice.slug}`} className="rounded-full bg-coral/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-coral">
            {practice.title}
          </Link>
        )}
      </div>

      <p className="mt-4 line-clamp-4 whitespace-pre-line text-base leading-8 text-teal/70">{entry.body}</p>
    </article>
  );
}

function SelectField({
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

function toEntry(draft: DraftEntry, id: string, createdAt: string, updatedAt: string): JournalEntry {
  return {
    id,
    createdAt,
    updatedAt,
    title: draft.title.trim() || undefined,
    body: draft.body.trim(),
    relatedHorizonIds: draft.relatedHorizonIds,
    relatedPracticeSlug: draft.relatedPracticeSlug || undefined,
    mood: draft.mood || undefined,
    relationshipContext: draft.relationshipContext || undefined,
  };
}

function toggleId(ids: number[], id: number) {
  return ids.includes(id) ? ids.filter((candidate) => candidate !== id) : [...ids, id].sort((a, b) => a - b);
}

function sortByUpdatedDate(a: JournalEntry, b: JournalEntry) {
  return b.updatedAt.localeCompare(a.updatedAt);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
