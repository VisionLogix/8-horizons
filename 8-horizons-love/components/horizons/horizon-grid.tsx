import { horizons } from "@/data/horizons";
import { HorizonCard } from "@/components/horizons/horizon-card";

export function HorizonGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {horizons.map((horizon) => (
        <HorizonCard key={horizon.slug} horizon={horizon} />
      ))}
    </div>
  );
}
