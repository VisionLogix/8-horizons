import { Suspense } from "react";
import { JournalWorkspace } from "@/components/journal/journal-workspace";
import { horizons } from "@/data/horizons";
import { practices } from "@/data/practices";

export default function JournalPage() {
  return (
    <Suspense fallback={null}>
      <JournalWorkspace horizons={horizons} practices={practices} />
    </Suspense>
  );
}
