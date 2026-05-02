import Link from "next/link";
import {
  Activity,
  Eye,
  Globe2,
  HeartHandshake,
  Landmark,
  ListChecks,
  Moon,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import type { Horizon } from "@/types/horizon";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const toneClasses: Record<Horizon["colorTokens"]["primary"], string> = {
  teal: "bg-teal/10 text-teal border-teal/15",
  gold: "bg-gold/12 text-gold border-gold/20",
  coral: "bg-coral/12 text-coral border-coral/20",
  violet: "bg-violet/12 text-violet border-violet/20",
  sage: "bg-sage/14 text-sage border-sage/20",
  amber: "bg-amber/12 text-amber border-amber/20",
};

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

export function HorizonCard({ horizon }: { horizon: Horizon }) {
  const Icon = horizonIcons[horizon.iconName] ?? Eye;

  return (
    <Link href={`/horizons/${horizon.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-glow">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <span
              className={cn(
                "flex size-12 items-center justify-center rounded-2xl border",
                toneClasses[horizon.colorTokens.primary],
              )}
            >
              <Icon className="size-5" />
            </span>
            <span className="font-serif text-5xl leading-none text-teal/10 transition group-hover:text-gold/30">
              {String(horizon.id).padStart(2, "0")}
            </span>
          </div>
          <CardTitle>{horizon.name}</CardTitle>
          <CardDescription>{horizon.subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-teal/72">{horizon.summary}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
