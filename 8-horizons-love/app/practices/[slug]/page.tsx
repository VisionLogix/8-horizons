import { notFound } from "next/navigation";
import { PracticeDetail } from "@/components/practices/practice-detail";
import { horizons } from "@/data/horizons";
import { getPracticeBySlug, getPracticesByHorizonIds, practices } from "@/data/practices";

export function generateStaticParams() {
  return practices.map((practice) => ({
    slug: practice.slug,
  }));
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const practice = getPracticeBySlug(slug);

  if (!practice) {
    notFound();
  }

  const relatedPractices = getPracticesByHorizonIds(practice.horizonIds)
    .filter((relatedPractice) => relatedPractice.slug !== practice.slug)
    .slice(0, 4);

  return <PracticeDetail practice={practice} horizons={horizons} relatedPractices={relatedPractices} />;
}
