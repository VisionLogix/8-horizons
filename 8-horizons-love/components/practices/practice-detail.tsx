import Link from "next/link";
import { ArrowLeft, ArrowRight, HeartHandshake, PenLine, ScanHeart, Sparkles, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { PracticeCompletionButton } from "@/components/practices/practice-completion-button";
import type { Horizon } from "@/types/horizon";
import type { Practice } from "@/types/practice";

export function PracticeDetail({
  practice,
  horizons,
  relatedPractices,
}: {
  practice: Practice;
  horizons: Horizon[];
  relatedPractices: Practice[];
}) {
  const relatedHorizons = practice.horizonIds
    .map((id) => horizons.find((horizon) => horizon.id === id))
    .filter(Boolean) as Horizon[];
  const journalHref = `/journal?practice=${practice.slug}${relatedHorizons[0] ? `&horizon=${relatedHorizons[0].slug}` : ""}`;

  return (
    <div className="space-y-7">
      <Link
        href="/practices"
        className="inline-flex items-center gap-2 text-sm font-bold text-teal/66 transition hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <ArrowLeft className="size-4" />
        Back to Practices
      </Link>

      <PageHeader eyebrow={practice.type} title={practice.title} description={practice.summary} className="to-coral/12">
        <div className="flex flex-wrap gap-2">
          {relatedHorizons.map((horizon) => (
            <Link
              key={horizon.id}
              href={`/horizons/${horizon.slug}`}
              className="rounded-full border border-teal/10 bg-white/56 px-4 py-2 text-sm font-bold text-teal/70 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Horizon {horizon.id}: {horizon.name}
            </Link>
          ))}
          <span className="rounded-full bg-gold/12 px-4 py-2 text-sm font-bold text-gold">{practice.duration}</span>
          <span className="rounded-full bg-teal/8 px-4 py-2 text-sm font-bold text-teal/66">{practice.mode}</span>
          <span className="rounded-full bg-sage/14 px-4 py-2 text-sm font-bold text-teal/62">{practice.intensity}</span>
        </div>
      </PageHeader>

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
        <main className="space-y-5">
          <SectionCard eyebrow="Recommended For" title="When this practice may help">
            <div className="flex flex-wrap gap-2">
              {practice.recommendedFor.map((item) => (
                <span key={item} className="rounded-full border border-teal/10 bg-white/58 px-4 py-2 text-sm font-semibold text-teal/68">
                  {item}
                </span>
              ))}
            </div>
          </SectionCard>

          <SectionCard eyebrow="Guided Practice" title="Steps">
            <ol className="space-y-3">
              {practice.steps.map((step, index) => (
                <li key={step} className="grid gap-4 rounded-[1.5rem] border border-teal/10 bg-white/54 p-5 sm:grid-cols-[3rem_minmax(0,1fr)]">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-gold/14 font-serif text-2xl text-gold">{index + 1}</span>
                  <p className="self-center text-base leading-7 text-teal/72">{step}</p>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard eyebrow="Integration" title="Reflection Questions">
            <div className="grid gap-3 md:grid-cols-2">
              {practice.reflectionQuestions.map((question) => (
                <div key={question} className="rounded-[1.5rem] border border-teal/10 bg-white/54 p-5">
                  <Sparkles className="mb-3 size-5 text-gold" />
                  <p className="text-base font-semibold leading-7 text-teal/72">{question}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          {!!practice.cautions?.length && (
            <SectionCard eyebrow="Care Notes" title="Cautions">
              <div className="space-y-3">
                {practice.cautions.map((caution) => (
                  <div key={caution} className="flex gap-3 rounded-[1.5rem] border border-coral/16 bg-coral/8 p-5 text-sm leading-7 text-teal/72">
                    <TriangleAlert className="mt-1 size-5 shrink-0 text-coral" />
                    <p>{caution}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}
        </main>

        <aside className="space-y-5 xl:sticky xl:top-28 xl:self-start">
          <PracticeCompletionButton practice={practice} journalHref={journalHref} />

          <SectionCard eyebrow="Related" title="Horizons">
            <div className="space-y-2">
              {relatedHorizons.map((horizon) => (
                <Link
                  key={horizon.id}
                  href={`/horizons/${horizon.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-teal/10 bg-white/56 px-4 py-3 text-sm font-semibold text-teal/72 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>H{horizon.id} {horizon.name}</span>
                  <ArrowRight className="size-4" />
                </Link>
              ))}
            </div>
          </SectionCard>

          <SectionCard eyebrow="Next" title="Related Practices">
            <div className="space-y-2">
              {relatedPractices.map((relatedPractice) => (
                <Link
                  key={relatedPractice.id}
                  href={`/practices/${relatedPractice.slug}`}
                  className="block rounded-2xl border border-teal/10 bg-white/56 px-4 py-3 text-sm font-semibold text-teal/72 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {relatedPractice.title}
                </Link>
              ))}
            </div>
          </SectionCard>

          <div className="grid gap-3">
            <SoftButton asChild variant="outline" className="w-full bg-white/60">
              <Link href="/practices">
                <HeartHandshake className="size-4" />
                Back to Practices
              </Link>
            </SoftButton>
            <SoftButton asChild variant="outline" className="w-full bg-white/60">
              <Link href={journalHref}>
                <PenLine className="size-4" />
                Reflect on this practice
              </Link>
            </SoftButton>
            <SoftButton asChild className="w-full">
              <Link href="/scan">
                <ScanHeart className="size-4" />
                Take a Relationship Scan
              </Link>
            </SoftButton>
          </div>
        </aside>
      </div>
    </div>
  );
}
