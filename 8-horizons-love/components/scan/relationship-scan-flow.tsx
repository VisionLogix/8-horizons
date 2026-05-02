"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, HeartHandshake, Minus, Plus, ScanHeart, Sparkles } from "lucide-react";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { cn } from "@/lib/utils";
import type { HorizonColorToken } from "@/types/horizon";

type ScanHorizon = {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  essence: string;
  summary: string;
  colorTokens: {
    primary: HorizonColorToken;
    accent: HorizonColorToken;
  };
};

type RelationshipType = "Romantic partnership" | "Family relationship" | "Friendship" | "Work relationship" | "Other";
type ScanMode = "Solo" | "Together" | "Preparing to discuss";
type ProbeSectionId = "inner" | "between" | "around";

type Probe = {
  label: string;
  sectionId: ProbeSectionId;
  horizonWeights: Partial<Record<number, number>>;
};

type ScanResult = {
  id: string;
  createdAt: string;
  relationshipType: RelationshipType;
  scanMode: ScanMode;
  challenge: string;
  selectedSymptoms: string[];
  horizonScores: Record<number, number>;
  primaryHorizonIds: number[];
  secondaryHorizonIds: number[];
  growthEdgeHorizonIds: number[];
};

const steps = ["Welcome", "Context", "Challenge", "What Happens?", "Confirm the Map", "Review"];

const relationshipTypes: RelationshipType[] = [
  "Romantic partnership",
  "Family relationship",
  "Friendship",
  "Work relationship",
  "Other",
];

const scanModes: ScanMode[] = ["Solo", "Together", "Preparing to discuss"];

const exampleChallenges = [
  "We keep fighting about sex",
  "We feel more like roommates than partners",
  "Money conversations become tense",
  "One of us shuts down during conflict",
  "We are overwhelmed by life logistics",
  "We love each other but keep repeating the same pattern",
  "We are struggling to rebuild trust",
  "External stress is wearing us down",
];

const probeSections: Array<{ id: ProbeSectionId; title: string; description: string }> = [
  {
    id: "inner",
    title: "What happens in you?",
    description: "Feelings, old activation, and what your body may be carrying.",
  },
  {
    id: "between",
    title: "What happens between you?",
    description: "Closeness, trust, roles, and the loops that happen between you.",
  },
  {
    id: "around",
    title: "What happens around the relationship?",
    description: "Actions, agreements, routines, and outside pressures shaping the issue.",
  },
];

const probes: Probe[] = [
  { sectionId: "inner", label: "I’m not fully clear what I’m feeling yet.", horizonWeights: { 1: 2 } },
  { sectionId: "inner", label: "I react before I understand what got touched.", horizonWeights: { 1: 1, 2: 2, 5: 1 } },
  { sectionId: "inner", label: "It is hard to say what I need without blaming or shutting down.", horizonWeights: { 1: 2, 3: 1 } },
  { sectionId: "inner", label: "My reaction feels bigger than this one moment.", horizonWeights: { 2: 2, 5: 1 } },
  { sectionId: "inner", label: "Old wounds, fears, or expectations seem to enter the room.", horizonWeights: { 2: 2, 3: 1 } },
  { sectionId: "inner", label: "I may be seeing the other person through an old story.", horizonWeights: { 2: 2, 1: 1 } },
  { sectionId: "inner", label: "My body gets tense, numb, flooded, or shut down.", horizonWeights: { 5: 2, 2: 1 } },
  { sectionId: "inner", label: "Sleep, stress, health, desire, or fatigue seem to be part of this.", horizonWeights: { 5: 2, 8: 1 } },

  { sectionId: "between", label: "I feel unseen, misunderstood, or alone in it.", horizonWeights: { 3: 2, 1: 1 } },
  { sectionId: "between", label: "We feel more like roommates, coworkers, or opponents than people on the same side.", horizonWeights: { 3: 2, 6: 1 } },
  { sectionId: "between", label: "Warmth, humor, affection, or trust gets harder to reach.", horizonWeights: { 3: 2, 5: 1 } },
  { sectionId: "between", label: "We keep finding ourselves in the same conflict loop.", horizonWeights: { 4: 2, 2: 1 } },
  { sectionId: "between", label: "One of us tends to push while the other pulls away.", horizonWeights: { 4: 2, 2: 1, 6: 1 } },
  { sectionId: "between", label: "We slip into fixed roles that neither of us really wants.", horizonWeights: { 4: 2, 7: 1 } },
  { sectionId: "between", label: "The same conversation keeps coming back with different details.", horizonWeights: { 4: 2, 7: 1 } },

  { sectionId: "around", label: "Someone avoids, delays, forgets, or breaks agreements.", horizonWeights: { 6: 2, 7: 1 } },
  { sectionId: "around", label: "Daily habits are quietly creating friction.", horizonWeights: { 6: 2, 7: 1 } },
  { sectionId: "around", label: "The way we talk about it tends to make it worse.", horizonWeights: { 6: 2, 4: 1 } },
  { sectionId: "around", label: "We do not have a clear way to talk, pause, repair, or decide.", horizonWeights: { 7: 2, 6: 1 } },
  { sectionId: "around", label: "Boundaries, routines, or agreements are fuzzy.", horizonWeights: { 7: 2, 6: 1 } },
  { sectionId: "around", label: "This issue needs a steadier container than we currently have.", horizonWeights: { 7: 2 } },
  { sectionId: "around", label: "Money, work, family, schedules, technology, or home environment are shaping this.", horizonWeights: { 8: 2, 7: 1 } },
  { sectionId: "around", label: "Outside stress or lack of support is making this harder than it would otherwise be.", horizonWeights: { 8: 2, 3: 1, 5: 1 } },
];

const horizonExplanations: Record<number, string> = {
  1: "Does this issue involve confusion, unnamed feelings, self-perception, or difficulty knowing what you need?",
  2: "Does this issue activate old fears, protective strategies, projection, or reactions that feel bigger than the moment?",
  3: "Does this issue affect closeness, felt safety, warmth, trust, or being understood?",
  4: "Does this issue follow a familiar role, pattern, conflict loop, or pursue-withdraw dynamic?",
  5: "Does this issue involve body capacity, stress, fatigue, health, desire, arousal, shutdown, or nervous-system activation?",
  6: "Does this issue show up in actions, habits, avoidance, follow-through, communication behavior, or repair attempts?",
  7: "Do you have a clear agreement, ritual, boundary, routine, or repair process for this?",
  8: "Are money, work, family, schedules, technology, culture, environment, or lack of support shaping the issue?",
};

const toneClasses: Record<HorizonColorToken, string> = {
  teal: "border-teal/18 bg-teal/8",
  gold: "border-gold/24 bg-gold/10",
  coral: "border-coral/22 bg-coral/10",
  violet: "border-violet/22 bg-violet/10",
  sage: "border-sage/24 bg-sage/12",
  amber: "border-amber/24 bg-amber/10",
};

export function RelationshipScanFlow({ horizons }: { horizons: ScanHorizon[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [relationshipType, setRelationshipType] = useState<RelationshipType | "">("");
  const [scanMode, setScanMode] = useState<ScanMode | "">("");
  const [challenge, setChallenge] = useState("");
  const [selectedProbes, setSelectedProbes] = useState<string[]>([]);
  const [scoreOverrides, setScoreOverrides] = useState<Partial<Record<number, number>>>({});

  const suggestedScores = useMemo(
    () => calculateSuggestedScores(horizons, selectedProbes, challenge),
    [challenge, horizons, selectedProbes],
  );
  const horizonScores = useMemo(
    () => Object.fromEntries(horizons.map((horizon) => [horizon.id, scoreOverrides[horizon.id] ?? suggestedScores[horizon.id] ?? 1])),
    [horizons, scoreOverrides, suggestedScores],
  ) as Record<number, number>;
  const likelyHorizons = useMemo(() => rankScores(horizonScores).slice(0, 4), [horizonScores]);
  const selectedProbesBySection = useMemo(() => groupSelectedProbes(selectedProbes), [selectedProbes]);

  const validationMessage = useMemo(() => {
    if (step === 1 && (!relationshipType || !scanMode)) {
      return "Choose a relationship type and scan mode before continuing.";
    }

    if (step === 2 && !challenge.trim()) {
      return "Add a short challenge description before continuing.";
    }

    if (step === 3 && !selectedProbes.length) {
      return "Choose at least one statement that describes what happens in, between, or around the relationship.";
    }

    if (step === 5 && (!relationshipType || !scanMode || !challenge.trim())) {
      return "Relationship context and challenge description are required before generating your map.";
    }

    return "";
  }, [challenge, relationshipType, scanMode, selectedProbes.length, step]);

  const canContinue = !validationMessage;
  const isWelcomeStep = step === 0;
  const activeStep = Math.max(step, 1);
  const totalActiveSteps = steps.length - 1;
  const progress = isWelcomeStep ? 0 : (activeStep / totalActiveSteps) * 100;

  function goNext() {
    if (!canContinue) {
      return;
    }

    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function goBack() {
    setStep((current) => Math.max(current - 1, 0));
  }

  function toggleProbe(label: string) {
    setSelectedProbes((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );
  }

  function adjustScore(horizonId: number, delta: number) {
    setScoreOverrides((current) => ({
      ...current,
      [horizonId]: clamp((current[horizonId] ?? suggestedScores[horizonId] ?? 1) + delta, 1, 10),
    }));
  }

  function setScore(horizonId: number, score: number) {
    setScoreOverrides((current) => ({
      ...current,
      [horizonId]: score,
    }));
  }

  function generateMap() {
    if (!relationshipType || !scanMode || !challenge.trim()) {
      return;
    }

    const rankedHigh = rankScores(horizonScores);
    const rankedLow = [...rankedHigh].sort((a, b) => a.score - b.score || a.horizonId - b.horizonId);
    const result: ScanResult = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      relationshipType,
      scanMode,
      challenge: challenge.trim(),
      selectedSymptoms: selectedProbes,
      horizonScores,
      primaryHorizonIds: rankedHigh.slice(0, 2).map((item) => item.horizonId),
      secondaryHorizonIds: rankedHigh.slice(2, 4).map((item) => item.horizonId),
      growthEdgeHorizonIds: rankedLow.slice(0, 2).map((item) => item.horizonId),
    };

    localStorage.setItem("eightHorizonsLatestScan", JSON.stringify(result));
    router.push("/my-map");
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2.75rem] border border-gold/20 bg-gradient-to-br from-white/80 via-parchment/74 to-coral/10 p-6 shadow-glow sm:p-9 lg:p-12">
        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-gold/18 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-72 rounded-full bg-sage/14 blur-3xl" />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/48 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-gold">
            <ScanHeart className="size-4" />
            Reflective relationship scan
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-none tracking-tight text-teal sm:text-7xl">
            Relationship Scan
          </h1>
          <p className="mt-4 font-serif text-3xl leading-tight text-teal/75">
            Where is love flowing, and where is it blocked?
          </p>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-teal/70">
            Bring one relationship challenge at a time. The scan will ask what you notice, then translate those
            responses into a provisional map for reflection and practice.
          </p>
          <p className="mt-5 max-w-2xl rounded-3xl border border-coral/20 bg-white/48 p-4 text-sm leading-6 text-teal/66">
            You do not need to understand the 8 Horizons before you begin. Curiosity is enough.
          </p>
        </div>
      </section>

      <SectionCard className="lg:p-9">
        <div className="mb-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                {isWelcomeStep ? "Orientation" : `Step ${activeStep} of ${totalActiveSteps}`}
              </p>
              <p className="mt-1 font-serif text-3xl leading-tight text-teal">{steps[step]}</p>
            </div>
            {!isWelcomeStep && (
              <p className="rounded-full border border-teal/10 bg-white/52 px-4 py-2 text-sm font-semibold text-teal/62">
                {Math.round(progress)}% complete
              </p>
            )}
          </div>
          {!isWelcomeStep && (
            <>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-teal/8">
                <div className="h-full rounded-full bg-gradient-to-r from-teal via-gold to-coral" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {steps.slice(1).map((label, index) => (
                  <div
                    key={label}
                    className={cn(
                      "h-1.5 rounded-full transition",
                      index + 1 <= step ? "bg-teal/70" : "bg-teal/10",
                    )}
                    aria-label={label}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {step === 0 && (
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
            <div>
              <h2 className="font-serif text-4xl leading-tight text-teal sm:text-5xl">Begin with one relationship challenge.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-teal/70">
                Move slowly. You are not trying to decide who is right or wrong. You are locating where attention,
                care, and practice may be most useful.
              </p>
            </div>
            <div className="rounded-[2rem] border border-teal/10 bg-gradient-to-br from-teal/10 to-white/45 p-6 text-center shadow-card">
              <HeartHandshake className="mx-auto size-14 text-coral" />
              <p className="mt-4 font-serif text-2xl leading-tight text-teal">A provisional map, not a verdict.</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-7 lg:grid-cols-2">
            <ChoiceGroup
              title="What kind of relationship are you exploring?"
              options={relationshipTypes}
              value={relationshipType}
              onChange={(value) => setRelationshipType(value as RelationshipType)}
            />
            <ChoiceGroup
              title="Are you doing this solo or with someone else?"
              options={scanModes}
              value={scanMode}
              onChange={(value) => setScanMode(value as ScanMode)}
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <label htmlFor="challenge" className="font-serif text-3xl leading-tight text-teal sm:text-4xl">
              What is one relationship challenge you want to understand more clearly?
            </label>
            <textarea
              id="challenge"
              value={challenge}
              onChange={(event) => setChallenge(event.target.value)}
              className="mt-5 min-h-44 w-full rounded-[2rem] border border-teal/10 bg-white/56 p-5 text-base leading-7 text-teal shadow-inner outline-none transition placeholder:text-teal/35 focus:border-gold/35 focus:ring-4 focus:ring-gold/10"
              placeholder="Describe the pattern, tension, rupture, or question. A few honest sentences are enough."
            />
            <div className="mt-5 flex flex-wrap gap-2">
              {exampleChallenges.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setChallenge(example)}
                  className="rounded-full border border-teal/10 bg-white/58 px-4 py-2.5 text-sm font-semibold text-teal/66 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-serif text-3xl leading-tight text-teal sm:text-4xl">What happens?</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-teal/66">
              Select what feels true enough. These are not labels; they are clues that help the map notice where
              attention may be needed.
            </p>
            <div className="mt-6 grid gap-5">
              {probeSections.map((section) => (
                <div key={section.id} className="rounded-[1.8rem] border border-teal/10 bg-white/44 p-5">
                  <div className="mb-4">
                    <h3 className="font-serif text-3xl leading-tight text-teal">{section.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-teal/62">{section.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {probes.filter((probe) => probe.sectionId === section.id).map((probe) => {
                      const selected = selectedProbes.includes(probe.label);

                      return (
                        <button
                          key={probe.label}
                          type="button"
                          onClick={() => toggleProbe(probe.label)}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                            selected
                              ? "border-teal bg-teal text-parchment shadow-sm"
                              : "border-teal/10 bg-white/60 text-teal/66 hover:bg-white/85 hover:text-teal",
                          )}
                        >
                          {selected && <Check className="size-4 shrink-0" />}
                          {probe.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-4xl leading-tight text-teal">Here’s what the scan is noticing.</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-teal/68">
                These horizons may be especially worth tending. Adjust gently if your lived sense says one should
                be more or less central.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {likelyHorizons.map(({ horizonId, score }) => {
                const horizon = horizons.find((item) => item.id === horizonId);
                if (!horizon) {
                  return null;
                }

                return (
                  <div key={horizon.id} className={cn("rounded-[1.7rem] border p-5", toneClasses[horizon.colorTokens.primary])}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Horizon {horizon.id}</p>
                    <h3 className="mt-1 font-serif text-3xl text-teal">{horizon.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-teal/68">{horizonExplanations[horizon.id]}</p>
                    <div className="mt-5 flex items-center justify-between rounded-2xl border border-teal/10 bg-white/56 p-3">
                      <button
                        type="button"
                        onClick={() => adjustScore(horizon.id, -1)}
                        className="flex size-10 items-center justify-center rounded-full bg-white text-teal shadow-sm transition hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        aria-label={`Decrease ${horizon.name} score`}
                      >
                        <Minus className="size-4" />
                      </button>
                      <div className="text-center">
                        <p className="font-serif text-4xl leading-none text-teal">{score}</p>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal/50">signal</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => adjustScore(horizon.id, 1)}
                        className="flex size-10 items-center justify-center rounded-full bg-white text-teal shadow-sm transition hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        aria-label={`Increase ${horizon.name} score`}
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <details className="rounded-[1.8rem] border border-teal/10 bg-white/42">
              <summary className="cursor-pointer list-none p-5 font-serif text-2xl text-teal marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                Fine-tune all horizons if you want
              </summary>
              <div className="grid gap-3 border-t border-teal/10 p-5">
                {horizons.map((horizon) => (
                  <div key={horizon.slug} className="grid gap-4 rounded-[1.25rem] bg-white/54 p-4 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Horizon {horizon.id}</p>
                      <p className="font-serif text-2xl text-teal">{horizon.name}</p>
                      <p className="mt-1 text-sm leading-6 text-teal/62">{horizonExplanations[horizon.id]}</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-teal/60">Low</span>
                        <span className="font-serif text-3xl leading-none text-teal">{horizonScores[horizon.id]}</span>
                        <span className="text-sm font-semibold text-teal/60">High</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={horizonScores[horizon.id]}
                        onChange={(event) => setScore(horizon.id, Number(event.target.value))}
                        className="mt-4 w-full accent-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-4xl leading-tight text-teal">Review what you noticed.</h2>
              <p className="mt-3 text-base leading-7 text-teal/68">
                If this feels close enough, generate your map. You can treat it as a starting point, not a final answer.
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <ReviewBlock title="Relationship type" value={relationshipType || "Not selected"} />
              <ReviewBlock title="Scan mode" value={scanMode || "Not selected"} />
            </div>
              <ReviewBlock title="The challenge you named" value={challenge || "No challenge entered"} large />
            <div className="grid gap-4 lg:grid-cols-3">
              {probeSections.map((section) => (
                <div key={section.id} className="rounded-[1.8rem] border border-teal/10 bg-white/48 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{section.title}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(selectedProbesBySection[section.id] ?? []).length ? (
                      selectedProbesBySection[section.id].map((probe) => (
                        <span key={probe} className="rounded-full bg-teal/8 px-3 py-1.5 text-sm font-semibold text-teal/68">
                          {probe}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-teal/58">No statements selected.</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <HorizonSummary title="Likely primary horizons" description="Where this challenge seems most active." horizons={rankScores(horizonScores).slice(0, 2)} allHorizons={horizons} />
              <HorizonSummary title="Likely secondary horizons" description="Places that may be supporting or amplifying the pattern." horizons={rankScores(horizonScores).slice(2, 4)} allHorizons={horizons} />
            </div>
          </div>
        )}

        {validationMessage && <p className="mt-6 rounded-2xl bg-coral/10 px-4 py-3 text-sm font-semibold text-coral">{validationMessage}</p>}

        <div className="mt-9 flex flex-col-reverse justify-between gap-3 border-t border-teal/10 pt-6 sm:flex-row">
          <SoftButton type="button" variant="ghost" onClick={goBack} disabled={step === 0}>
            <ArrowLeft className="size-4" />
            Back
          </SoftButton>
          {step === 0 && (
            <SoftButton type="button" onClick={goNext} className="h-12 px-6">
              Begin Scan <ArrowRight className="size-4" />
            </SoftButton>
          )}
          {step > 0 && step < steps.length - 1 && (
            <SoftButton type="button" onClick={goNext} disabled={!canContinue} className="h-12 px-6">
              Continue <ArrowRight className="size-4" />
            </SoftButton>
          )}
          {step === steps.length - 1 && (
            <SoftButton type="button" onClick={generateMap} disabled={!canContinue} className="h-12 px-6">
              <Sparkles className="size-4" />
              Generate My Map
            </SoftButton>
          )}
        </div>
      </SectionCard>
    </div>
  );
}

function ChoiceGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <h2 className="font-serif text-3xl leading-tight text-teal sm:text-4xl">{title}</h2>
      <div className="mt-5 grid gap-3">
        {options.map((option) => {
          const selected = value === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "flex items-center justify-between rounded-[1.4rem] border px-5 py-4 text-left text-base font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                selected
                  ? "border-teal bg-teal text-parchment shadow-sm"
                  : "border-teal/10 bg-white/48 text-teal/68 hover:bg-white/75 hover:text-teal",
              )}
            >
              {option}
              {selected && <Check className="size-5" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ReviewBlock({ title, value, large = false }: { title: string; value: string; large?: boolean }) {
  return (
    <div className={cn("rounded-[1.8rem] border border-teal/10 bg-white/48 p-5", large && "lg:col-span-2")}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{title}</p>
      <p className="mt-3 text-base leading-7 text-teal/72">{value}</p>
    </div>
  );
}

function HorizonSummary({
  title,
  description,
  horizons,
  allHorizons,
}: {
  title: string;
  description: string;
  horizons: Array<{ horizonId: number; score: number }>;
  allHorizons: ScanHorizon[];
}) {
  return (
    <div className="rounded-[1.8rem] border border-teal/10 bg-white/48 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{title}</p>
      <p className="mt-2 text-sm leading-6 text-teal/62">{description}</p>
      <div className="mt-3 space-y-2">
        {horizons.map(({ horizonId, score }) => {
          const horizon = allHorizons.find((item) => item.id === horizonId);
          return horizon ? (
            <div key={horizonId} className="flex items-center justify-between rounded-2xl bg-parchment/55 px-4 py-3">
              <span className="font-semibold text-teal/72">{horizon.name}</span>
              <span className="font-serif text-2xl text-teal">{score}/10</span>
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
}

function calculateSuggestedScores(horizons: ScanHorizon[], selectedProbeLabels: string[], challenge: string) {
  const weights: Record<number, number> = Object.fromEntries(horizons.map((horizon) => [horizon.id, 0]));

  selectedProbeLabels.forEach((label) => {
    const probe = probes.find((item) => item.label === label);
    if (!probe) {
      return;
    }

    Object.entries(probe.horizonWeights).forEach(([horizonId, weight]) => {
      weights[Number(horizonId)] = (weights[Number(horizonId)] ?? 0) + (weight ?? 0);
    });
  });

  applyChallengeWeights(weights, challenge);

  const maxWeight = Math.max(...Object.values(weights), 0);
  return Object.fromEntries(
    horizons.map((horizon) => {
      const weight = weights[horizon.id] ?? 0;
      const score = maxWeight > 0 ? clamp(Math.round(1 + (weight / maxWeight) * 9), 1, 10) : 5;
      return [horizon.id, score];
    }),
  ) as Record<number, number>;
}

function applyChallengeWeights(weights: Record<number, number>, challenge: string) {
  const normalized = challenge.toLowerCase();
  const patterns: Array<{ match: RegExp; weights: Partial<Record<number, number>> }> = [
    { match: /sex|sexual|desire|intimacy/, weights: { 5: 2, 3: 1 } },
    { match: /roommate|distant|connection|alone/, weights: { 3: 2, 6: 1 } },
    { match: /money|financial|budget|debt/, weights: { 8: 2, 7: 1 } },
    { match: /shut down|withdraw|avoid/, weights: { 2: 1, 5: 1, 6: 1 } },
    { match: /logistics|schedule|overwhelmed|chores|calendar/, weights: { 7: 2, 8: 1 } },
    { match: /repeat|pattern|same fight|loop/, weights: { 4: 2, 2: 1 } },
    { match: /trust|repair|agreement|betray/, weights: { 6: 2, 3: 1, 7: 1 } },
    { match: /external|stress|work|family|technology|environment/, weights: { 8: 2, 5: 1 } },
  ];

  patterns.forEach((pattern) => {
    if (!pattern.match.test(normalized)) {
      return;
    }

    Object.entries(pattern.weights).forEach(([horizonId, weight]) => {
      weights[Number(horizonId)] = (weights[Number(horizonId)] ?? 0) + (weight ?? 0);
    });
  });
}

function groupSelectedProbes(selectedProbeLabels: string[]) {
  return selectedProbeLabels.reduce<Record<ProbeSectionId, string[]>>(
    (groups, label) => {
      const probe = probes.find((item) => item.label === label);
      if (probe) {
        groups[probe.sectionId].push(label);
      }
      return groups;
    },
    { inner: [], between: [], around: [] },
  );
}

function rankScores(scores: Record<number, number>) {
  return Object.entries(scores)
    .map(([horizonId, score]) => ({ horizonId: Number(horizonId), score }))
    .sort((a, b) => b.score - a.score || a.horizonId - b.horizonId);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
