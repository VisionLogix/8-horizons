import type { Horizon } from "@/types/horizon";
import type { Practice } from "@/types/practice";

const primaryTemplates: Record<number, string> = {
  1: "Awareness may be central here because the challenge likely begins with inner experience that has not fully become clear yet: feelings, needs, stories, or self-perception.",
  2: "Unconscious may be active because old fears, protective strategies, or familiar emotional reflexes may be shaping the present moment.",
  3: "Connection may be central because the issue seems to touch closeness, warmth, felt safety, trust, or the sense of being understood.",
  4: "Dynamics may be central because the challenge appears to move through a recurring loop, role, or conflict pattern that keeps pulling you back in.",
  5: "Embodiment may be central because body capacity, stress, fatigue, desire, shutdown, or nervous-system activation may be affecting what feels possible.",
  6: "Behavior may be central because the pattern is becoming visible through actions, habits, avoidance, follow-through, communication, or repair attempts.",
  7: "Container may be central because the relationship may need clearer agreements, boundaries, routines, rituals, or a steadier process for repair.",
  8: "Conditions may be central because outside pressures like money, work, family, schedules, technology, environment, or support may be shaping the issue.",
};

const secondaryTemplates: Record<number, string> = {
  1: "Awareness may be amplifying the pattern when feelings or needs stay unnamed, making the next conversation harder to enter cleanly.",
  2: "Unconscious may be supporting the pattern through old expectations or protective moves that quietly influence the present.",
  3: "Connection may be a supporting horizon if the pattern becomes harder when warmth, trust, or felt safety drops.",
  4: "Dynamics may be maintaining the issue if the same role or loop keeps reorganizing the conversation.",
  5: "Embodiment may be amplifying the pattern when stress, fatigue, desire, pain, or shutdown lowers relational capacity.",
  6: "Behavior may be supporting the pattern when small repeated actions or missed repairs make the issue more durable.",
  7: "Container may be maintaining the issue if there is no clear structure for agreement, repair, boundaries, or shared decision-making.",
  8: "Conditions may be amplifying the issue when outside stress makes the relationship carry more than it can easily metabolize.",
};

const growthTemplates: Record<number, string> = {
  1: "A gentle growth edge may be pausing long enough to name what is true inside before moving into explanation or action.",
  2: "A gentle growth edge may be meeting old protective patterns with curiosity, without letting them steer the whole relationship.",
  3: "A gentle growth edge may be rebuilding enough warmth and felt safety that practical problem-solving can actually land.",
  4: "A gentle growth edge may be naming the pattern as something you are both inside, rather than treating one person as the pattern.",
  5: "A gentle growth edge may be tending the body first so repair, intimacy, or decision-making has more capacity underneath it.",
  6: "A gentle growth edge may be making care visible through one specific behavior, repair, or follow-through.",
  7: "A gentle growth edge may be creating a small container: a rhythm, agreement, boundary, or process that lowers ambiguity.",
  8: "A gentle growth edge may be naming outside pressures clearly so they are not mistaken for personal failure or lack of love.",
};

const pairingRules: Array<{ ids: number[]; insight: string }> = [
  {
    ids: [3, 4],
    insight: "Connection and Dynamics together often suggest that the felt bond and the conflict loop are feeding each other. Rebuilding warmth while also naming the pattern may matter more than solving the content immediately.",
  },
  {
    ids: [5, 3],
    insight: "Embodiment and Connection together suggest that nervous-system capacity may shape how safe or close the relationship feels. Body regulation may need to come before deeper conversation.",
  },
  {
    ids: [7, 6],
    insight: "Container and Behavior together suggest that repeated actions may need clearer structure. A small agreement, rhythm, or repair process can make care more visible.",
  },
  {
    ids: [8, 7],
    insight: "Conditions and Container together suggest that outside pressures may be straining the relationship’s structure. Naming the pressure and updating agreements may reduce blame.",
  },
  {
    ids: [2, 4],
    insight: "Unconscious and Dynamics together suggest that old protective patterns may be entering a familiar relational loop. The first move may be to notice the cycle without shaming either person.",
  },
  {
    ids: [1, 2],
    insight: "Awareness and Unconscious together suggest that inner clarity and older emotional material are intertwined. Slow self-contact may help separate what is happening now from what has been activated.",
  },
  {
    ids: [8, 5],
    insight: "Conditions and Embodiment together suggest that external stress may be living in the body. Practical support and regulation may be more useful than another hard conversation at first.",
  },
];

export function getPrimaryHorizonInterpretation(horizon: Horizon) {
  return primaryTemplates[horizon.id] ?? `${horizon.name} may be one of the main places this challenge is asking for attention.`;
}

export function getSecondaryHorizonInterpretation(horizon: Horizon) {
  return secondaryTemplates[horizon.id] ?? `${horizon.name} may be supporting or amplifying the wider pattern.`;
}

export function getGrowthEdgeInterpretation(horizon: Horizon) {
  return growthTemplates[horizon.id] ?? `${horizon.name} may be a capacity to strengthen gently, one small step at a time.`;
}

export function getPairingInsight(primaryIds: number[], secondaryIds: number[]) {
  const activeIds = new Set([...primaryIds, ...secondaryIds]);
  const rule = pairingRules.find((candidate) => candidate.ids.every((id) => activeIds.has(id)));

  return rule?.insight ?? "The selected horizons may be interacting as one living pattern. Start by tending the most active horizon, then notice what shifts in the others.";
}

export function getStaticUnpausedLoop(horizonIds: number[]) {
  const uniqueIds = Array.from(new Set(horizonIds)).filter(Boolean);
  const names = uniqueIds.map((id) => horizonName(id));

  if (uniqueIds.length < 2) {
    return "One horizon may be asking for focused attention first. As it softens or clarifies, the rest of the relationship system may become easier to read.";
  }

  return `${names.join(" may influence ")}. This does not mean one thing causes another; it is one possible ripple pattern to explore gently.`;
}

export function getPracticeRationale(practice: Practice, horizonIds: number[]) {
  const overlap = practice.horizonIds.find((id) => horizonIds.includes(id)) ?? practice.horizonIds[0];
  const horizon = horizonName(overlap);

  if (practice.type === "Somatic") {
    return `This fits because ${horizon} may need more body capacity before the issue can be discussed clearly.`;
  }
  if (practice.type === "Conversation") {
    return `This fits because ${horizon} may need a safer, more focused conversation rather than another attempt to solve everything at once.`;
  }
  if (practice.type === "Planning") {
    return `This fits because ${horizon} may become easier to tend when the next step, boundary, or agreement is made visible.`;
  }
  if (practice.type === "Repair") {
    return `This fits because ${horizon} may need care to become visible through responsibility, repair, and follow-through.`;
  }
  if (practice.type === "Assessment") {
    return `This fits because ${horizon} may become less overwhelming when the pattern is mapped with warmth and precision.`;
  }
  if (practice.type === "Support Pathway") {
    return `This fits because ${horizon} may need support beyond the two of you.`;
  }
  if (practice.type === "Ritual") {
    return `This fits because ${horizon} may strengthen through a repeatable rhythm, not just a single insight.`;
  }

  return `This fits because it gives ${horizon} one small, concrete place to begin.`;
}

export function getOpeningMapSummary({
  challenge,
  primaryHorizons,
  selectedSignals,
}: {
  challenge: string;
  primaryHorizons: Horizon[];
  selectedSignals: string[];
}) {
  const names = primaryHorizons.map((horizon) => horizon.name).join(" and ");
  const signalText = selectedSignals.length
    ? `The signals you selected suggest the pattern is showing up in lived moments, not just in ideas about the relationship.`
    : `Even without many selected signals, the map can still offer a starting point for reflection.`;

  return `For “${challenge},” this map is pointing first toward ${names || "the most active horizons"}. ${signalText} Treat this as a place to begin: tend one horizon, try one small practice, and notice what shifts.`;
}

export function getLeveragePoint(primaryIds: number[], secondaryIds: number[]) {
  const activeIds = new Set([...primaryIds, ...secondaryIds]);

  if (activeIds.has(7)) {
    return "Begin with a small container: a rhythm, agreement, boundary, or repair process that makes the issue easier to hold.";
  }
  if (activeIds.has(5)) {
    return "Begin with the body. Regulate the nervous system or lower pressure before trying to have a heavy conversation.";
  }
  if (activeIds.has(3)) {
    return "Begin by rebuilding felt safety. A little warmth or understanding may make problem-solving more possible.";
  }
  if (activeIds.has(4)) {
    return "Begin by making the pattern visible without blame. Name the loop before trying to fix the content.";
  }
  if (activeIds.has(8)) {
    return "Begin by naming the outside pressure clearly so it is not mistaken for personal failure or lack of love.";
  }

  return "Begin with the gentlest primary-horizon practice. Choose something small enough to actually try today.";
}

function horizonName(id: number) {
  const names: Record<number, string> = {
    1: "Awareness",
    2: "Unconscious",
    3: "Connection",
    4: "Dynamics",
    5: "Embodiment",
    6: "Behavior",
    7: "Container",
    8: "Conditions",
  };

  return names[id] ?? `Horizon ${id}`;
}
