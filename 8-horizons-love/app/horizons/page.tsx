import { horizons } from "@/data/horizons";
import { HorizonAtlas } from "@/components/horizons/horizon-atlas";
import { HorizonMap } from "@/components/horizons/horizon-map";

export default function HorizonsPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-gold/20 bg-gradient-to-br from-white/78 via-parchment/72 to-sage/16 p-6 shadow-glow sm:p-8 lg:p-10">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-gold/16 blur-3xl" />
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_26rem] xl:items-center">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">A living atlas of relational health</p>
            <h1 className="mt-3 font-serif text-6xl leading-none tracking-tight text-teal sm:text-7xl">
              The 8 Horizons
            </h1>
            <p className="mt-4 font-serif text-3xl leading-tight text-teal/74">
              A living atlas of relational health.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-teal/70">
              Paused mode lets us look at each horizon as a distinct territory of relationship. It helps us
              notice where love is flowing, where it is blocked, and where attention is needed.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm xl:max-w-none">
            <HorizonMap horizons={horizons} />
          </div>
        </div>
      </section>

      <HorizonAtlas horizons={horizons} />
    </div>
  );
}
