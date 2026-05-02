import { getPracticeBySlug, practices } from "@/data/practices";

export const practiceCollections = [
  {
    id: "start-here",
    title: "Start Here",
    summary: "Lightweight practices for finding the next honest move.",
    practiceSlugs: ["daily-self-contact-check-in", "we-space-check-in", "nervous-system-reset", "relationship-ritual-builder"],
  },
  {
    id: "for-disconnection",
    title: "For Disconnection",
    summary: "Practices for restoring warmth, recognition, and shared meaning.",
    practiceSlugs: ["we-space-check-in", "deep-listening-practice", "shared-meaning-reflection", "gratitude-and-appreciation-exchange"],
  },
  {
    id: "for-conflict",
    title: "For Conflict",
    summary: "Practices for mapping cycles, interrupting escalation, and speaking more cleanly.",
    practiceSlugs: ["conflict-pattern-mapping", "communication-style-reflection", "pattern-interrupt-plan", "repair-attempt-practice"],
  },
  {
    id: "for-intimacy",
    title: "For Intimacy",
    summary: "Practices for body-aware closeness, affection, consent, and desire conversations.",
    practiceSlugs: ["affection-without-agenda", "embodied-intimacy-conversation", "we-space-check-in", "shared-meaning-reflection"],
  },
  {
    id: "for-external-stress",
    title: "For External Stress",
    summary: "Practices for money, time, environment, community, and outside pressure.",
    practiceSlugs: ["external-stressor-inventory", "financial-pressure-conversation", "environment-for-intimacy-audit", "support-system-mapping"],
  },
  {
    id: "for-repair",
    title: "For Repair",
    summary: "Practices for accountability, follow-through, and rebuilding trust after rupture.",
    practiceSlugs: ["repair-attempt-practice", "follow-through-audit", "shared-agreement-review", "deep-listening-practice"],
  },
  {
    id: "for-overwhelm",
    title: "For Overwhelm",
    summary: "Practices for slowing down, regulating, and distinguishing relationship problems from capacity problems.",
    practiceSlugs: ["nervous-system-reset", "sleep-and-stress-check", "body-signal-journal", "support-system-mapping"],
  },
];

export function getPracticeCollectionById(id: string) {
  return practiceCollections.find((collection) => collection.id === id);
}

export function getPracticesForCollection(id: string) {
  const collection = getPracticeCollectionById(id);
  if (!collection) {
    return [];
  }

  const slugSet = new Set(collection.practiceSlugs);
  return practices.filter((practice) => slugSet.has(practice.slug));
}

export function getPracticeCollectionDiagnostics() {
  return practiceCollections.map((collection) => ({
    id: collection.id,
    missingPracticeSlugs: collection.practiceSlugs.filter((slug) => !getPracticeBySlug(slug)),
  }));
}
