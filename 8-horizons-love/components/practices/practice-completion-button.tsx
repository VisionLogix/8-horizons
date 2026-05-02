"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SoftButton } from "@/components/layout/soft-button";
import type { Practice } from "@/types/practice";

type PracticeCompletion = {
  practiceId: string;
  slug: string;
  dateCompleted: string;
  relatedHorizonIds: number[];
  completedAt?: string;
};

const completionKey = "eightHorizonsPracticeCompletions";

export function PracticeCompletionButton({ practice, journalHref }: { practice: Practice; journalHref: string }) {
  const [latestCompletion, setLatestCompletion] = useState<PracticeCompletion | null>(null);

  useEffect(() => {
    setLatestCompletion(getLatestCompletion(practice.slug));
  }, [practice.slug]);

  function markComplete() {
    const completion: PracticeCompletion = {
      practiceId: practice.id,
      slug: practice.slug,
      dateCompleted: new Date().toISOString(),
      relatedHorizonIds: practice.horizonIds,
    };
    const completions = readCompletions();
    localStorage.setItem(completionKey, JSON.stringify([...completions, completion]));
    setLatestCompletion(completion);
  }

  return (
    <div className="rounded-[1.6rem] border border-teal/10 bg-white/50 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Completion</p>
      {latestCompletion ? (
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-teal/72">
          <CheckCircle2 className="size-4 text-sage" />
          Completed {formatDate(getCompletionDate(latestCompletion))}
        </p>
      ) : (
        <p className="mt-3 text-sm leading-6 text-teal/66">Mark this practice complete when you have tried it.</p>
      )}
      <SoftButton onClick={markComplete} className="mt-4 w-full">
        <CheckCircle2 className="size-4" />
        {latestCompletion ? "Practice marked complete." : "Mark Complete"}
      </SoftButton>
      {latestCompletion && (
        <div className="mt-4 rounded-2xl border border-gold/18 bg-gold/8 p-4">
          <p className="text-sm leading-6 text-teal/70">Notice what changed while it is still fresh.</p>
          <SoftButton asChild variant="outline" className="mt-3 w-full bg-white/60">
            <Link href={journalHref}>Reflect on this practice</Link>
          </SoftButton>
        </div>
      )}
    </div>
  );
}

function getLatestCompletion(slug: string) {
  return readCompletions()
    .filter((completion) => completion.slug === slug)
    .sort((a, b) => getCompletionDate(b).localeCompare(getCompletionDate(a)))[0] ?? null;
}

function readCompletions(): PracticeCompletion[] {
  try {
    const stored = localStorage.getItem(completionKey);
    return stored ? (JSON.parse(stored) as PracticeCompletion[]) : [];
  } catch {
    return [];
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function getCompletionDate(completion: PracticeCompletion) {
  return completion.dateCompleted ?? completion.completedAt ?? "";
}
