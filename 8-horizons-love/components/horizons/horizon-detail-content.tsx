import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Compass,
  HeartHandshake,
  Layers3,
  Lightbulb,
  PenLine,
  Pause,
  Play,
  ScanHeart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Horizon } from "@/types/horizon";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { getPracticesByHorizonId } from "@/data/practices";
import { cn } from "@/lib/utils";
import type { Practice } from "@/types/practice";

type DetailSection = {
  title: string;
  eyebrow: string;
  defaultOpen?: boolean;
  icon: LucideIcon;
  children: ReactNode;
};

const sectionAliases = {
  summary: ["Summary", "Explanation"],
  keyFactors: ["Common Factors", "Key Factors"],
  everydayExamples: ["Everyday Relatable Examples", "Everyday Examples"],
  keyQuestions: ["Key Questions"],
  keyPractices: ["Key Practices"],
  commonChallenges: ["Common Challenges"],
  toolsAndResources: ["Tools and Resources"],
  caseStudies: ["Case Studies or Scenarios"],
  impactOfNeglect: ["Impact of Neglect"],
  measurementIndicators: ["Measurement Indicators"],
  shapesOtherHorizons: ["How This Horizon Shapes Others", "How This Horizon Shapes the Others"],
  shapedByOtherHorizons: ["How Other Horizons Shape This Horizon"],
  popularRelationshipBooks: ["Popular Relationship Books"],
};

const allHeadings = Object.values(sectionAliases).flat();

const tonePanels: Record<Horizon["colorTokens"]["primary"], string> = {
  teal: "from-teal/12 via-white/55 to-gold/8",
  gold: "from-gold/16 via-white/55 to-sage/10",
  coral: "from-coral/16 via-white/58 to-gold/10",
  violet: "from-violet/16 via-white/55 to-coral/8",
  sage: "from-sage/16 via-white/55 to-amber/10",
  amber: "from-amber/16 via-white/55 to-teal/8",
};

export function HorizonDetailContent({
  horizon,
  relatedHorizons,
}: {
  horizon: Horizon;
  relatedHorizons: Horizon[];
}) {
  const connectionMode = horizon.slug === "connection";
  const curatedPractices = getPracticesByHorizonId(horizon.id);
  const sourcePracticeNotes = extractSection(horizon.sourceMarkdown, sectionAliases.keyPractices);
  const sections: DetailSection[] = [
    {
      title: "Summary",
      eyebrow: "Orientation",
      defaultOpen: true,
      icon: Compass,
      children: <RichText text={extractSection(horizon.sourceMarkdown, sectionAliases.summary) || horizon.summary} />,
    },
    {
      title: "Key Factors",
      eyebrow: "What to notice",
      defaultOpen: true,
      icon: Layers3,
      children: <FactorGrid horizon={horizon} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.keyFactors)} />,
    },
    {
      title: "Everyday Examples",
      eyebrow: "In daily life",
      icon: Lightbulb,
      children: <BulletList items={horizon.everydayExamples} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.everydayExamples)} />,
    },
    {
      title: "Key Questions",
      eyebrow: "Inquiry",
      defaultOpen: true,
      icon: Sparkles,
      children: (
        <div className="grid gap-3 md:grid-cols-2">
          {horizon.keyQuestions.map((question) => (
            <div key={question.id} className="rounded-3xl border border-teal/10 bg-white/50 p-5">
              <p className="font-semibold leading-7 text-teal">{question.question}</p>
              <p className="mt-2 text-sm leading-6 text-teal/62">{question.intent}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Key Practices",
      eyebrow: "Practice",
      defaultOpen: true,
      icon: HeartHandshake,
      children: (
        <div className="space-y-5">
          <PracticeGrid practices={curatedPractices} />
          <SourcePracticeNotes text={sourcePracticeNotes} />
        </div>
      ),
    },
    {
      title: "Common Challenges",
      eyebrow: "Friction points",
      icon: CircleAlert,
      children: <BulletList items={horizon.commonChallenges} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.commonChallenges)} />,
    },
    {
      title: "Tools and Resources",
      eyebrow: "Support",
      icon: BookOpen,
      children: (
        <div className="space-y-3">
          {horizon.toolsAndResources.map((resource) => (
            <div key={resource.id} className="rounded-3xl border border-teal/10 bg-white/50 p-5">
              <p className="font-semibold text-teal">{resource.title}</p>
              <p className="mt-2 text-sm leading-6 text-teal/65">{resource.summary}</p>
            </div>
          ))}
          {!horizon.toolsAndResources.length && <RichText text={extractSection(horizon.sourceMarkdown, sectionAliases.toolsAndResources)} />}
        </div>
      ),
    },
    {
      title: "Case Studies or Scenarios",
      eyebrow: "Applied view",
      icon: Lightbulb,
      children: (
        <div className="space-y-3">
          {horizon.caseStudies.map((caseStudy) => (
            <div key={caseStudy.id} className="rounded-3xl border border-teal/10 bg-white/50 p-5">
              <p className="font-serif text-xl text-teal">{caseStudy.title}</p>
              <p className="mt-2 text-sm leading-6 text-teal/66">{caseStudy.summary}</p>
              <p className="mt-3 text-sm font-semibold leading-6 text-coral">{caseStudy.reflectionPrompt}</p>
            </div>
          ))}
          {!horizon.caseStudies.length && <RichText text={extractSection(horizon.sourceMarkdown, sectionAliases.caseStudies)} />}
        </div>
      ),
    },
    {
      title: "Impact of Neglect",
      eyebrow: "When unattended",
      icon: CircleAlert,
      children: <BulletList items={horizon.impactOfNeglect} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.impactOfNeglect)} />,
    },
    {
      title: "Measurement Indicators",
      eyebrow: "Signals",
      icon: CheckCircle2,
      children: <BulletList items={horizon.measurementIndicators} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.measurementIndicators)} />,
    },
    {
      title: "How this Horizon Shapes the Others",
      eyebrow: "Influence outward",
      icon: ArrowRight,
      children: <InfluenceList horizons={horizon.shapesOtherHorizons} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.shapesOtherHorizons)} />,
    },
    {
      title: "How Other Horizons Shape this Horizon",
      eyebrow: "Influence inward",
      icon: ArrowRight,
      children: <InfluenceList horizons={horizon.shapedByOtherHorizons} fallback={extractSection(horizon.sourceMarkdown, sectionAliases.shapedByOtherHorizons)} />,
    },
    {
      title: "Popular Relationship Books",
      eyebrow: "Further study",
      icon: BookOpen,
      children: (
        <div className="space-y-3">
          {horizon.popularRelationshipBooks.map((book) => (
            <div key={book.id} className="rounded-3xl border border-teal/10 bg-white/50 p-5">
              <p className="font-serif text-xl leading-7 text-teal">{book.title}</p>
              {book.author && <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-gold">{book.author}</p>}
              {book.relevance && <p className="mt-3 text-sm leading-6 text-teal/66">{book.relevance}</p>}
            </div>
          ))}
          {!horizon.popularRelationshipBooks.length && <RichText text={extractSection(horizon.sourceMarkdown, sectionAliases.popularRelationshipBooks)} />}
        </div>
      ),
    },
  ].filter((section) => hasContent(section.children));

  return (
    <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <main className="space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;

          return (
            <details
              key={section.title}
              open={section.defaultOpen}
              className={cn(
                "group rounded-[2rem] border border-teal/10 bg-gradient-to-br p-0 shadow-card backdrop-blur transition-shadow hover:shadow-glow",
                tonePanels[horizon.colorTokens.primary],
                connectionMode && index < 5 && "border-coral/18 shadow-[0_24px_70px_rgba(217,128,111,0.13)]",
              )}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-6">
                <span className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-white/58 text-teal shadow-sm">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.22em] text-gold">{section.eyebrow}</span>
                    <span className="mt-1 block font-serif text-2xl leading-tight text-teal sm:text-3xl">{section.title}</span>
                  </span>
                </span>
                <span className="rounded-full border border-teal/10 bg-white/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal/55 group-open:hidden">
                  Open
                </span>
                <span className="hidden rounded-full border border-teal/10 bg-white/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal/55 group-open:block">
                  Close
                </span>
              </summary>
              <div className="border-t border-teal/10 px-5 pb-6 pt-5 sm:px-6">{section.children}</div>
            </details>
          );
        })}
      </main>

      <aside className="space-y-5 xl:sticky xl:top-28 xl:self-start">
        <SectionCard
          eyebrow="Practice"
          title="Start a Practice"
          description="Begin with one concrete action that makes this horizon easier to feel, discuss, or repair."
          className={cn("bg-gradient-to-br", tonePanels[horizon.colorTokens.primary])}
        >
          <SoftButton asChild className="w-full">
            <Link href="/scan">
              <ScanHeart className="size-4" />
              Begin a scan focused on this horizon
            </Link>
          </SoftButton>
          <SoftButton asChild variant="outline" className="mt-3 w-full bg-white/60">
            <Link href={`/journal?horizon=${horizon.slug}`}>
              <PenLine className="size-4" />
              Reflect on this horizon
            </Link>
          </SoftButton>
        </SectionCard>

        {!!relatedHorizons.length && (
          <SectionCard eyebrow="Related" title="Related horizons">
            <div className="space-y-2">
              {relatedHorizons.slice(0, 6).map((related) => (
                <Link
                  key={related.slug}
                  href={`/horizons/${related.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-teal/10 bg-white/56 px-4 py-3 text-sm font-semibold text-teal/72 transition hover:bg-white/85 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>
                    <span className="mr-2 text-gold">{related.id}</span>
                    {related.name}
                  </span>
                  <ArrowRight className="size-4" />
                </Link>
              ))}
            </div>
          </SectionCard>
        )}

        <SectionCard eyebrow="Modes" title="Paused / Unpaused">
          <div className="space-y-3">
            <div className="rounded-3xl border border-teal/10 bg-white/48 p-4">
              <p className="flex items-center gap-2 font-semibold text-teal">
                <Pause className="size-4 text-gold" />
                Paused
              </p>
              <p className="mt-2 text-sm leading-6 text-teal/64">Understand this horizon as a distinct territory.</p>
            </div>
            <div className="rounded-3xl border border-teal/10 bg-white/48 p-4">
              <p className="flex items-center gap-2 font-semibold text-teal">
                <Play className="size-4 text-coral" />
                Unpaused
              </p>
              <p className="mt-2 text-sm leading-6 text-teal/64">Notice how it shapes and is shaped by the others.</p>
            </div>
          </div>
        </SectionCard>
      </aside>
    </div>
  );
}

function FactorGrid({ horizon, fallback }: { horizon: Horizon; fallback: string }) {
  if (!horizon.keyFactors.length) {
    return <RichText text={fallback} />;
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {horizon.keyFactors.map((factor) => (
        <div key={factor.id} className="rounded-3xl border border-teal/10 bg-white/58 p-5">
          <p className="font-serif text-xl leading-7 text-teal">{factor.label}</p>
          <p className="mt-2 text-sm leading-6 text-teal/66">{factor.description}</p>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, fallback }: { items: string[]; fallback: string }) {
  if (!items.length) {
    return <RichText text={fallback} />;
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="rounded-3xl border border-teal/10 bg-white/56 px-5 py-4 text-sm leading-7 text-teal/70">
          {item}
        </li>
      ))}
    </ul>
  );
}

function PracticeGrid({ practices }: { practices: Practice[] }) {
  if (!practices.length) {
    return (
      <div className="rounded-3xl border border-teal/10 bg-white/56 p-5">
        <p className="text-sm leading-7 text-teal/68">Curated practices for this horizon are being prepared.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {practices.map((practice) => (
        <Link
          key={practice.id}
          href={`/practices/${practice.slug}`}
          className="group flex min-h-60 flex-col rounded-3xl border border-teal/10 bg-white/58 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/28 hover:bg-white/78 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-teal/8 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-teal/68">
              {practice.mode}
            </span>
            <span className="rounded-full bg-gold/12 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold">
              {practice.duration}
            </span>
            <span className="rounded-full bg-sage/14 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-teal/62">
              {practice.intensity}
            </span>
          </div>
          <p className="mt-5 font-serif text-xl leading-7 text-teal transition group-hover:text-teal">{practice.title}</p>
          <p className="mt-3 text-sm leading-6 text-teal/68">{practice.summary}</p>
          <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-[0.18em] text-coral">
            View practice
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}

function SourcePracticeNotes({ text }: { text: string }) {
  if (!text.trim()) {
    return null;
  }

  return (
    <details className="group rounded-3xl border border-teal/10 bg-white/36">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
        <span>
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-gold">Source notes</span>
          <span className="mt-1 block font-serif text-xl text-teal">Expanded Source Material</span>
        </span>
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal/52 group-open:hidden">Open</span>
        <span className="hidden text-xs font-bold uppercase tracking-[0.16em] text-teal/52 group-open:block">Close</span>
      </summary>
      <div className="border-t border-teal/10 p-5">
        <RichText text={text} subdued />
      </div>
    </details>
  );
}

function InfluenceList({ horizons, fallback }: { horizons: { horizonId: number; summary: string }[]; fallback: string }) {
  if (!horizons.length) {
    return <RichText text={fallback} />;
  }

  return (
    <div className="space-y-3">
      {horizons.map((influence) => (
        <div key={`${influence.horizonId}-${influence.summary}`} className="rounded-3xl border border-teal/10 bg-white/56 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Horizon {influence.horizonId}</p>
          <p className="mt-2 text-sm leading-7 text-teal/70">{influence.summary}</p>
        </div>
      ))}
    </div>
  );
}

function RichText({ text, subdued = false }: { text: string; subdued?: boolean }) {
  const blocks = splitTextBlocks(text);
  if (!blocks.length) {
    return null;
  }

  return (
    <div className={cn("space-y-3", subdued && "rounded-3xl border border-teal/10 bg-white/34 p-5")}>
      {blocks.map((block) => (
        <p key={block} className="text-base leading-8 text-teal/72">
          {block}
        </p>
      ))}
    </div>
  );
}

function extractSection(markdown: string, aliases: string[]) {
  const cleaned = markdown.trim();
  const matches = aliases
    .map((alias) => ({ alias, index: cleaned.search(new RegExp(`(^|\\n)${escapeRegExp(alias)}:\\s*`, "i")) }))
    .filter((match) => match.index >= 0)
    .sort((a, b) => a.index - b.index);

  if (!matches.length) {
    return "";
  }

  const match = matches[0];
  const headingMatch = cleaned.slice(match.index).match(new RegExp(`${escapeRegExp(match.alias)}:\\s*`, "i"));
  const contentStart = match.index + (headingMatch?.[0].length ?? match.alias.length + 1);
  const nextHeadingIndexes = allHeadings
    .filter((heading) => heading !== match.alias)
    .map((heading) => cleaned.slice(contentStart).search(new RegExp(`\\n${escapeRegExp(heading)}:\\s*`, "i")))
    .filter((index) => index >= 0);
  const contentEnd = nextHeadingIndexes.length ? contentStart + Math.min(...nextHeadingIndexes) : cleaned.length;

  return cleaned.slice(contentStart, contentEnd).trim();
}

function splitTextBlocks(text: string) {
  return text
    .replace(/&nbsp;/g, " ")
    .split(/\n{2,}/)
    .map((block) => block.replace(/\n/g, " ").replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasContent(node: ReactNode) {
  return Boolean(node);
}
