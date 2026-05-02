import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { SectionCard } from "@/components/layout/section-card";

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-7">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      {children ?? (
        <SectionCard>
          <p className="text-teal/70">Placeholder content. Local static data only, no backend connected.</p>
        </SectionCard>
      )}
    </div>
  );
}
