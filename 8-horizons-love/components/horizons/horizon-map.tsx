import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import type { Horizon } from "@/types/horizon";
import { cn } from "@/lib/utils";

const nodeAngles: Record<number, number> = {
  1: 247.5,
  2: 202.5,
  3: 157.5,
  4: 112.5,
  7: 22.5,
  8: 67.5,
  5: 292.5,
  6: 337.5,
};

const nodeRadius = 38;
const labelRadius = 26;

const quadrantLabels = [
  { label: "Being", angle: 225 },
  { label: "Doing", angle: 315 },
  { label: "Being Together", angle: 135 },
  { label: "Doing Together", angle: 45 },
];

function polarToPercent(angle: number, radius = nodeRadius) {
  const radians = (angle * Math.PI) / 180;

  return {
    x: 50 + Math.cos(radians) * radius,
    y: 50 + Math.sin(radians) * radius,
  };
}

export function HorizonMap({
  horizons,
  highlights,
}: {
  horizons: Horizon[];
  highlights?: {
    primaryHorizonIds?: number[];
    secondaryHorizonIds?: number[];
    growthEdgeHorizonIds?: number[];
  };
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[620px] sm:max-w-[720px]">
      <div className="absolute inset-[6%] rounded-full border border-gold/25 bg-[radial-gradient(circle,rgba(255,255,255,0.66)_0%,rgba(245,236,217,0.48)_50%,rgba(15,79,75,0.06)_100%)] shadow-glow" />
      <div className="absolute inset-[18%] rounded-full border border-teal/10" />
      <div className="absolute inset-x-[50%] top-[8%] h-[84%] w-px bg-gradient-to-b from-transparent via-teal/24 to-transparent" />
      <div className="absolute inset-y-[50%] left-[8%] h-px w-[84%] bg-gradient-to-r from-transparent via-teal/24 to-transparent" />

      <svg className="pointer-events-none absolute inset-[8%] size-[84%]" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(15,79,75,0.12)" strokeWidth="0.7" />
        {Object.entries(nodeAngles).map(([id, angle]) => {
          const point = polarToPercent(angle, nodeRadius);

          return (
          <line
            key={id}
            x1="50"
            y1="50"
            x2={point.x}
            y2={point.y}
            stroke="rgba(182,139,61,0.16)"
            strokeWidth="0.55"
          />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 z-20 flex size-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/25 bg-white/80 text-center text-teal shadow-card backdrop-blur sm:size-32">
        <HeartHandshake className="size-6 text-coral sm:size-9" />
        <span className="mt-1 font-serif text-base leading-none sm:mt-2 sm:text-xl">Love</span>
        <span className="mt-0.5 hidden text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold sm:block sm:text-xs">as system</span>
      </div>

      {quadrantLabels.map((quadrant) => {
        const point = polarToPercent(quadrant.angle, labelRadius);
        const words = quadrant.label.split(" ");

        return (
          <div
            key={quadrant.label}
            className="pointer-events-none absolute z-[5] max-w-20 -translate-x-1/2 -translate-y-1/2 text-center text-[0.56rem] font-semibold uppercase leading-tight tracking-[0.18em] text-teal/60 sm:max-w-28 sm:text-[0.68rem] sm:tracking-[0.24em]"
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
            }}
          >
            {words.length > 1 ? (
              <>
                {words[0]}
                <br />
                {words.slice(1).join(" ")}
              </>
            ) : (
              quadrant.label
            )}
          </div>
        );
      })}

      {horizons.map((horizon) => {
        const isPrimary = highlights?.primaryHorizonIds?.includes(horizon.id);
        const isSecondary = highlights?.secondaryHorizonIds?.includes(horizon.id);
        const isGrowthEdge = highlights?.growthEdgeHorizonIds?.includes(horizon.id);
        const angle = nodeAngles[horizon.id] ?? 90;
        const point = polarToPercent(angle);

        return (
          <Link
            key={horizon.slug}
            href={`/horizons/${horizon.slug}`}
            className={cn(
              "absolute z-10 flex w-[5.35rem] flex-col items-center rounded-[1.1rem] border px-2 py-2 text-center shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/82 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:w-36 sm:rounded-[1.4rem] sm:px-3 sm:py-3",
              "sm:w-[7.6rem]",
              "border-teal/22 bg-teal/10 text-teal",
              isPrimary && "border-gold/80 bg-white/90 shadow-[0_0_0_5px_rgba(182,139,61,0.18),0_22px_60px_rgba(182,139,61,0.28)]",
              isSecondary && "border-coral/55 bg-white/78 shadow-[0_0_0_4px_rgba(217,128,111,0.14)]",
              isGrowthEdge && "border-dashed border-teal/45 bg-parchment/75 opacity-90",
            )}
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-white/80 text-[0.68rem] font-bold shadow-sm sm:size-7 sm:text-xs">
              {horizon.id}
            </span>
            <span className="mt-1.5 max-w-full truncate font-serif text-xs leading-none text-teal sm:mt-2 sm:text-base">{horizon.name}</span>
            <span className="mt-1 hidden text-[0.66rem] font-bold uppercase tracking-[0.16em] text-teal/50 sm:block">
              {horizon.shortName}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
