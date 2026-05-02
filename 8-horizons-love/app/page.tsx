import Link from "next/link";
import { ArrowRight, ChevronRight, HeartHandshake, Pause, Play, ScanHeart } from "lucide-react";
import { horizons } from "@/data/horizons";
import { HorizonMap } from "@/components/horizons/horizon-map";
import { SectionCard } from "@/components/layout/section-card";
import { SoftButton } from "@/components/layout/soft-button";
import { cn } from "@/lib/utils";

const cardTone: Record<(typeof horizons)[number]["colorTokens"]["primary"], string> = {
  teal: "from-teal/12 to-white/35",
  gold: "from-gold/14 to-white/35",
  coral: "from-coral/14 to-white/35",
  violet: "from-violet/14 to-white/35",
  sage: "from-sage/16 to-white/35",
  amber: "from-amber/14 to-white/35",
};

export default function HomePage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <section className="relative overflow-hidden rounded-[2.75rem] border border-gold/20 bg-gradient-to-br from-white/78 via-parchment/76 to-sage/18 p-6 shadow-glow sm:p-10 lg:p-14">
        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-gold/18 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 size-72 -translate-x-1/2 rounded-full bg-coral/12 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-gold">
              <HeartHandshake className="size-4" />
              An integral map of relational health
            </p>
            <h1 className="font-serif text-6xl leading-[0.92] tracking-tight text-teal sm:text-7xl lg:text-8xl">
              8 Horizons of Love
            </h1>
            <p className="mt-5 font-serif text-3xl leading-tight text-teal/74 sm:text-4xl">
              An integral map of relational health.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-teal/70">
              Explore the eight dimensions that shape how love lives and grows in you, in your relationship,
              and in the world.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SoftButton asChild className="h-12 px-6">
                <Link href="/scan">
                  <ScanHeart className="size-4" />
                  Start a Relationship Scan
                </Link>
              </SoftButton>
              <SoftButton asChild variant="outline" className="h-12 px-6">
                <Link href="/horizons">
                  Explore the 8 Horizons <ArrowRight className="size-4" />
                </Link>
              </SoftButton>
            </div>
          </div>

          <HorizonMap horizons={horizons} />
        </div>
      </section>

      <SectionCard
        eyebrow="The eight territories"
        title="Every horizon reveals a different kind of relational intelligence."
        description="Cards use short previews from the real content. Detail pages retain the full source content for deeper rendering."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {horizons.map((horizon) => (
            <Link
              key={horizon.slug}
              href={`/horizons/${horizon.slug}`}
              className={cn(
                "group flex min-h-[22rem] flex-col justify-between rounded-[1.8rem] border border-teal/10 bg-gradient-to-br p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card",
                cardTone[horizon.colorTokens.primary],
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-serif text-5xl leading-none text-teal/18">
                    {String(horizon.id).padStart(2, "0")}
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/58 text-teal shadow-sm transition group-hover:bg-white">
                    <ChevronRight className="size-5" />
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-3xl leading-tight text-teal">{horizon.name}</h2>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                  {horizon.subtitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-teal/70">{horizon.essence || horizon.summary}</p>
              </div>
              <div className="mt-6 border-t border-teal/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal/45">Key factors</p>
                <p className="mt-2 text-sm leading-6 text-teal/68">
                  {horizon.keyFactors
                    .slice(0, 2)
                    .map((factor) => factor.label)
                    .join(" • ") || horizon.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </SectionCard>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-[2rem] border border-teal/10 bg-white/50 p-7 shadow-card backdrop-blur">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-gold/12 text-gold">
            <Pause className="size-6" />
          </div>
          <h2 className="mt-5 font-serif text-4xl text-teal">Paused View</h2>
          <p className="mt-4 text-lg leading-8 text-teal/70">
            Look at each horizon as a distinct territory. This helps us name what is happening clearly.
          </p>
        </article>
        <article className="rounded-[2rem] border border-teal/10 bg-gradient-to-br from-teal/8 via-white/52 to-coral/10 p-7 shadow-card backdrop-blur">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-coral/12 text-coral">
            <Play className="size-6" />
          </div>
          <h2 className="mt-5 font-serif text-4xl text-teal">Unpaused View</h2>
          <p className="mt-4 text-lg leading-8 text-teal/70">
            Press play and watch how the horizons influence one another. This helps us trace feedback loops
            and design better interventions.
          </p>
        </article>
      </section>

      <section className="relative overflow-hidden rounded-[2.5rem] border border-gold/25 bg-gradient-to-br from-teal to-teal/85 p-7 text-parchment shadow-glow sm:p-10 lg:p-12">
        <div className="absolute -right-16 -top-16 size-56 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -bottom-20 left-20 size-64 rounded-full bg-coral/18 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
            Love is a living system. When we tend to all eight horizons, relationships can thrive.
          </p>
          <SoftButton asChild variant="outline" className="h-12 shrink-0 border-white/20 bg-white/12 px-6 text-parchment hover:bg-white/20">
            <Link href="/scan">
              Start the Relationship Scan <ArrowRight className="size-4" />
            </Link>
          </SoftButton>
        </div>
      </section>
    </div>
  );
}
