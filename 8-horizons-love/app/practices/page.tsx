import { PageHeader } from "@/components/layout/page-header";
import { PracticeLibrary } from "@/components/practices/practice-library";
import { horizons } from "@/data/horizons";
import { practiceCollections } from "@/data/practice-collections";
import { practices } from "@/data/practices";

export default function PracticesPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Practice Library"
        title="Practices"
        description="Small, skillful ways to tend the horizons of love."
      >
        <p className="max-w-3xl text-base leading-8 text-teal/68">
          Practices help translate insight into lived change. Choose a horizon, a mode, and a level of depth to begin.
        </p>
      </PageHeader>
      <PracticeLibrary practices={practices} horizons={horizons} collections={practiceCollections} />
    </div>
  );
}
