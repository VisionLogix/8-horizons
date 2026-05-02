import { Gauge, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { SectionCard } from "@/components/layout/section-card";
import { StatCard } from "@/components/layout/stat-card";

export function ScanPreview() {
  return (
    <SectionCard
      eyebrow="Relationship Scan"
      title="Map the field before choosing the practice."
      description="A static preview of the future assessment experience, grounded in local data for now."
      className="border-coral/20 bg-gradient-to-br from-white/70 via-white/45 to-coral/10"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Regulation" value="72%" helper="Capacity before content." icon={HeartPulse} tone="coral" />
        <StatCard label="Repair" value="63%" helper="Impact named and tended." icon={ShieldCheck} tone="sage" />
        <StatCard label="Devotion" value="54%" helper="Rituals kept over time." icon={Sparkles} tone="gold" />
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-3xl border border-teal/10 bg-parchment/50 p-4 text-sm leading-6 text-teal/68">
        <Gauge className="size-5 shrink-0 text-coral" />
        Scan scoring will later connect each response to horizon-level indicators.
      </div>
    </SectionCard>
  );
}
