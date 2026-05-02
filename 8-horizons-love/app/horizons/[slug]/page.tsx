import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Eye,
  Globe2,
  HeartHandshake,
  Landmark,
  ListChecks,
  Moon,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { getHorizonBySlug, getRelatedHorizons, horizons } from "@/data/horizons";
import { HorizonDetailContent } from "@/components/horizons/horizon-detail-content";
import { SoftButton } from "@/components/layout/soft-button";
import { cn } from "@/lib/utils";

const horizonIcons: Record<string, LucideIcon> = {
  Activity,
  Eye,
  Globe2,
  HeartHandshake,
  Landmark,
  ListChecks,
  Moon,
  RefreshCw,
};

const heroTone = {
  teal: "from-teal/16 via-white/68 to-gold/10",
  gold: "from-gold/20 via-white/68 to-sage/10",
  coral: "from-coral/20 via-white/72 to-gold/12",
  violet: "from-violet/18 via-white/68 to-coral/10",
  sage: "from-sage/20 via-white/68 to-amber/12",
  amber: "from-amber/20 via-white/68 to-teal/10",
};

const emblemTone = {
  teal: "bg-teal/12 text-teal border-teal/20",
  gold: "bg-gold/14 text-gold border-gold/25",
  coral: "bg-coral/14 text-coral border-coral/25",
  violet: "bg-violet/14 text-violet border-violet/25",
  sage: "bg-sage/16 text-sage border-sage/30",
  amber: "bg-amber/14 text-amber border-amber/25",
};

export function generateStaticParams() {
  return horizons.map((horizon) => ({ slug: horizon.slug }));
}

export default async function HorizonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const horizon = getHorizonBySlug(slug);

  if (!horizon) {
    notFound();
  }

  const Icon = horizonIcons[horizon.iconName] ?? Eye;
  const relatedHorizons = getRelatedHorizons(horizon.id);
  const connectionMode = horizon.slug === "connection";

  return (
    <div className="space-y-7">
      <SoftButton asChild variant="ghost" className="px-3">
        <Link href="/horizons">
          <ArrowLeft className="size-4" />
          Back to The 8 Horizons
        </Link>
      </SoftButton>

      <section
        className={cn(
          "relative overflow-hidden rounded-[2.75rem] border border-gold/20 bg-gradient-to-br p-6 shadow-glow sm:p-9 lg:p-12",
          heroTone[horizon.colorTokens.primary],
          connectionMode && "border-coral/25 shadow-[0_28px_85px_rgba(217,128,111,0.16)]",
        )}
      >
        <div className="absolute -right-20 -top-24 size-80 rounded-full bg-gold/18 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 size-72 -translate-x-1/2 rounded-full bg-coral/12 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Horizon {horizon.id}</p>
            <h1 className="mt-3 font-serif text-5xl leading-[0.95] tracking-tight text-teal sm:text-7xl">
              Horizon {horizon.id}: {horizon.name}
            </h1>
            <p className="mt-4 font-serif text-3xl leading-tight text-teal/75">{horizon.subtitle}</p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.18em]">
              <span className="rounded-full border border-teal/10 bg-white/50 px-4 py-2 text-teal/62">{horizon.view}</span>
              <span className="rounded-full border border-gold/20 bg-white/50 px-4 py-2 text-gold">{horizon.quadrant}</span>
            </div>
            {horizon.essence && (
              <p className="mt-7 max-w-3xl font-serif text-3xl leading-10 text-teal">
                {connectionMode ? "A warm field of mutual resonance: " : ""}
                {horizon.essence}
              </p>
            )}
          </div>

          <div
            className={cn(
              "mx-auto flex size-52 items-center justify-center rounded-[3rem] border bg-white/52 shadow-card backdrop-blur sm:size-64",
              emblemTone[horizon.colorTokens.primary],
            )}
          >
            <div className="flex size-32 items-center justify-center rounded-full border border-white/60 bg-white/64 shadow-glow sm:size-40">
              <Icon className="size-16 sm:size-20" />
            </div>
          </div>
        </div>
      </section>

      <HorizonDetailContent horizon={horizon} relatedHorizons={relatedHorizons} />
    </div>
  );
}
