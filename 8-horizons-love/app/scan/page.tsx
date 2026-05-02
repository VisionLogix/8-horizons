import { horizons } from "@/data/horizons";
import { RelationshipScanFlow } from "@/components/scan/relationship-scan-flow";

export default function ScanPage() {
  const scanHorizons = horizons.map((horizon) => ({
    id: horizon.id,
    slug: horizon.slug,
    name: horizon.name,
    subtitle: horizon.subtitle,
    essence: horizon.essence,
    summary: horizon.summary,
    colorTokens: horizon.colorTokens,
  }));

  return <RelationshipScanFlow horizons={scanHorizons} />;
}
