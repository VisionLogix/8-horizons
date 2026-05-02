import type { Practice, PracticeIntensity, PracticeMode, PracticeType } from "@/types/practice";

const rawPractices: Practice[] = [
  p(1, "daily-self-contact-check-in", "Daily Self-Contact Check-In", "Reflection", "Solo", "Light", "5 minutes", "Pause to notice feeling, body sensation, story, and need before reacting.", ["Emotional reactivity", "Confusing inner experience", "Before a difficult conversation"], ["Take three slow breaths.", "Name one emotion without explaining it.", "Name one body sensation.", "Name the story you are telling yourself.", "Name one need or request underneath the reaction."], ["What changed when I named my inner experience?", "What was feeling, and what was interpretation?", "What would self-responsibility sound like here?"]),
  p(1, "emotion-naming-practice", "Emotion Naming Practice", "Reflection", "Either", "Light", "7 minutes", "Separate emotions, sensations, thoughts, and needs so communication becomes cleaner.", ["Feeling flooded", "Not knowing what you feel", "Wanting clearer communication"], ["Choose one recent relational moment.", "Say or write: I felt, I sensed, I thought, I needed.", "Remove blame language and try again.", "If together, let the listener reflect only what they heard."], ["Which emotion was easiest to name?", "Which part wanted to become blame?", "What helped the experience become clearer?"]),
  p(1, "body-signal-journal", "Body Signal Journal", "Reflection", "Solo", "Light", "8 minutes", "Track body cues that reveal emotional states before they become reactions.", ["Missing early warning signs", "Somatic tension", "Stress before conflict"], ["Choose one charged moment from the day.", "Write the first body signal you remember.", "Name the emotion connected to it.", "Name what you did next.", "Write one earlier support you could try next time."], ["What does my body notice before my mind has words?", "Which signal means I need to slow down?", "How can I honor the signal earlier?"]),
  p(1, "inner-dialogue-reflection", "Inner Dialogue Reflection", "Reflection", "Solo", "Standard", "12 minutes", "Explore the self-talk shaping your perception of yourself and the relationship.", ["Harsh self-talk", "Shame spirals", "Projection risk"], ["Write the main sentence you are saying to yourself.", "Identify whether it is protective, critical, fearful, or wise.", "Rewrite it in a kinder and more accurate voice.", "Name one action that follows from the kinder voice."], ["Whose voice does this sound like?", "What is this inner dialogue trying to protect?", "What would a steadier inner voice say?"]),

  p(2, "trigger-reflection", "Trigger Reflection", "Reflection", "Solo", "Standard", "10 minutes", "Trace a strong reaction back to earlier meanings, fears, or protective strategies.", ["Old wounds activated", "Attachment fear", "Reaction feels larger than the moment"], ["Identify the moment your system shifted.", "Name what you feared would happen.", "Ask what earlier experience this resembles.", "Identify the protective move you made.", "Write one compassionate sentence to the defended part."], ["What did this reaction protect me from feeling?", "What old expectation entered the present?", "What would be different if I could stay curious?"], ["If trauma memories become overwhelming, pause and seek qualified support."]),
  p(2, "shadow-reclaiming-journal", "Shadow Reclaiming Journal", "Reflection", "Solo", "Deep", "15 minutes", "Explore disowned qualities that may be appearing through projection or judgment.", ["Chronic blame", "Strong judgment", "Repeating projection"], ["Write the trait you most dislike in the other person.", "Describe how a subtle version may live in you.", "Name the value or protection inside that trait.", "Choose one mature way to reclaim the energy.", "Write one boundary if the behavior is harmful."], ["What part of me is difficult to own?", "What need is hidden inside the judgment?", "How could this become integration rather than blame?"], ["Do not use shadow work to excuse harm or avoid needed boundaries."]),
  p(2, "attachment-pattern-inquiry", "Attachment Pattern Inquiry", "Reflection", "Solo", "Standard", "12 minutes", "Notice the attachment strategy that appears when closeness, distance, or uncertainty feels threatening.", ["Fear of abandonment", "Avoidance", "Closeness-distance tension"], ["Recall a recent moment of attachment activation.", "Name whether you moved toward, away, against, or froze.", "Name what you needed but did not ask for clearly.", "Write one direct request that would support secure connection."], ["What kind of closeness or distance activates me?", "What protest or protection do I use?", "What would secure functioning ask for?"]),
  p(2, "defense-mechanism-noticing", "Defense Mechanism Noticing", "Reflection", "Solo", "Standard", "10 minutes", "Gently identify defenses such as denial, rationalizing, withdrawing, pleasing, or attacking.", ["Defensiveness", "Avoidance", "Hard-to-name protection"], ["Choose one tense interaction.", "Name the defense or protection you used.", "Name what feeling it helped you avoid.", "Thank the defense for trying to help.", "Choose one less costly protection for next time."], ["What was my defense trying to prevent?", "What did it cost the relationship?", "What softer protection could I practice?"]),

  p(3, "deep-listening-practice", "Deep Listening Practice", "Conversation", "Together", "Standard", "15 minutes", "Reflect emotional meaning before responding, fixing, or explaining.", ["Feeling unseen", "Defensiveness", "Repair conversations"], ["Choose a low-to-moderate topic.", "One person speaks for three minutes.", "The listener reflects feeling and meaning.", "The speaker clarifies only what was missed.", "Switch roles and close with appreciation."], ["Did I feel understood before advice arrived?", "What was hard to hear without defending?", "What helped connection deepen?"]),
  p(3, "we-space-check-in", "We-Space Check-In", "Conversation", "Together", "Light", "10 minutes", "Sense whether the relational field feels open, tense, distant, warm, or safe.", ["Loss of connection", "Feeling unseen", "Wanting warmth"], ["Sit without phones or multitasking.", "Each person names one word for the current we-space.", "Share one thing helping connection.", "Share one thing making connection harder.", "Name one gesture that would help today."], ["What is the emotional weather between us?", "What helps me feel seen?", "What small act would restore warmth?"]),
  p(3, "shared-meaning-reflection", "Shared Meaning Reflection", "Conversation", "Together", "Standard", "20 minutes", "Reconnect with the values, rituals, and purpose that make the relationship feel meaningful.", ["Drifting apart", "Loss of shared purpose", "Roommate feeling"], ["Name one value you want the relationship to express.", "Share one memory that felt meaningful.", "Identify one ritual or symbol worth protecting.", "Choose one small shared act for the week."], ["What are we serving together?", "What makes our bond feel meaningful?", "Which ritual keeps us oriented?"]),
  p(3, "gratitude-and-appreciation-exchange", "Gratitude and Appreciation Exchange", "Ritual", "Together", "Light", "8 minutes", "Trade specific appreciations to strengthen warmth and felt recognition.", ["Low warmth", "Resentment", "Need for positive contact"], ["Each person names three specific appreciations.", "Include one quality, one action, and one recent moment.", "Receive without deflecting.", "Close with one thing you want to notice more often."], ["What appreciation was easiest to receive?", "What do I want to notice more?", "How does specificity change the feeling?"]),

  p(4, "conflict-pattern-mapping", "Conflict Pattern Mapping", "Assessment", "Together", "Standard", "15 minutes", "Map the recurring conflict sequence so you can work with the pattern instead of blaming each other.", ["Repeating conflict", "Power struggle", "Pursue-withdraw cycles"], ["Choose one recurring conflict.", "Map trigger, first move, second move, escalation, and aftermath.", "Name each person's protection without blame.", "Identify one earlier interruption point.", "Choose one different move to try."], ["What is the dance we keep doing?", "What role do I usually take?", "Where could we interrupt the cycle?"]),
  p(4, "role-renegotiation-dialogue", "Role Renegotiation Dialogue", "Conversation", "Together", "Deep", "20 minutes", "Name fixed roles and choose a more flexible way to relate.", ["Rigid roles", "Power struggle", "One person over-functions"], ["Each person names the role they feel stuck in.", "Name what the role protects and costs.", "Name one role to practice less.", "Name one capacity to practice more.", "Agree on a cue when the old role returns."], ["Which role has become too narrow?", "What does this role protect?", "What would flexibility look like this week?"]),
  p(4, "permissions-and-taboos-conversation", "Permissions and Taboos Conversation", "Conversation", "Together", "Deep", "25 minutes", "Surface unspoken rules about what can be wanted, said, felt, or negotiated.", ["Hidden rules", "Avoided topics", "Fear of conflict"], ["Name one thing that feels hard to say.", "Name what you fear would happen if it were spoken.", "Identify whether the rule is protective, inherited, or current.", "Ask what new permission the relationship needs.", "Agree on one safe way to revisit the topic."], ["What are we not allowed to want or say?", "Who taught us this rule?", "What permission would make us more honest?"], ["Do not pressure disclosure where safety, coercion, or retaliation is present."]),
  p(4, "communication-style-reflection", "Communication Style Reflection", "Reflection", "Either", "Standard", "12 minutes", "Notice how each person tends to pursue, withdraw, explain, fix, protest, soften, or shut down.", ["Misattunement", "Escalation", "Different conflict styles"], ["Choose one recent conversation.", "Name your default communication move.", "Name the impact it may have had.", "Name what you were trying to protect.", "Choose one adjustment for next time."], ["What is my default move under stress?", "How might that land for the other person?", "What style would serve connection better?"]),

  p(5, "nervous-system-reset", "Nervous System Reset", "Somatic", "Either", "Light", "6 minutes", "Restore enough body capacity before repair, intimacy, or decision-making.", ["Stress", "Fatigue", "Conflict while dysregulated"], ["Pause and name that you are regulating, not leaving.", "Lengthen the exhale for ten breaths.", "Orient to five neutral or pleasant things.", "Relax jaw, shoulders, belly, and hands.", "Return when your body has slightly more capacity."], ["What did my body need before words?", "What changed after regulation?", "How can this pause feel safe?"], ["If either person feels unsafe, prioritize safety and outside support."]),
  p(5, "sleep-and-stress-check", "Sleep and Stress Check", "Assessment", "Either", "Light", "8 minutes", "Check whether depletion, sleep, hunger, illness, or stress load is driving the conflict.", ["Tired fights", "Irritability", "Low capacity"], ["Rate sleep, food, pain, stress, and energy from 1 to 10.", "Name the lowest-capacity area.", "Ask whether the conversation should wait.", "Choose one body support before continuing."], ["Is this a relationship problem or a capacity problem first?", "What body need is asking for care?", "What conversation should wait?"]),
  p(5, "affection-without-agenda", "Affection Without Agenda", "Somatic", "Together", "Light", "10 minutes", "Share consent-based closeness without pressure to perform, solve, or escalate.", ["Sexual mismatch", "Roommate feeling", "Need for safe closeness"], ["Ask what kind of non-demand affection feels welcome.", "Choose simple contact such as hand-holding or leaning.", "Agree nothing else is expected.", "Pause halfway and check consent.", "Close with one appreciation."], ["What closeness felt nourishing?", "Where did pressure appear?", "What helps affection feel safe?"], ["Stop immediately if either person feels pressured or unsafe."]),
  p(5, "embodied-intimacy-conversation", "Embodied Intimacy Conversation", "Conversation", "Together", "Deep", "25 minutes", "Talk about desire, touch, energy, and boundaries through body-aware language.", ["Sexual mismatch", "Touch avoidance", "Desire differences"], ["Each person names what helps their body feel safe.", "Name what supports desire or closeness.", "Name one boundary or no.", "Name one yes or curiosity.", "Agree on one low-pressure experiment."], ["What helps my body open?", "What shuts my body down?", "What boundary would make intimacy safer?"], ["For sexual pain, coercion, trauma, or medical concerns, seek qualified support."]),

  p(6, "repair-attempt-practice", "Repair Attempt Practice", "Repair", "Together", "Standard", "10 minutes", "Make one clean repair: name impact, take responsibility, and offer changed behavior.", ["After conflict", "Defensiveness", "Unfinished rupture"], ["Name the specific behavior.", "Name the impact without arguing intent.", "Take responsibility for your part.", "Offer one changed behavior.", "Ask what else is needed for repair."], ["Did I name impact clearly?", "Did I avoid defending intent?", "What action makes this repair trustworthy?"]),
  p(6, "follow-through-audit", "Follow-Through Audit", "Assessment", "Either", "Standard", "12 minutes", "Review promises, missed agreements, and the next visible behavior that would rebuild trust.", ["Broken agreements", "Trust strain", "Good intentions without change"], ["List recent agreements or implied promises.", "Mark kept, missed, or unclear.", "Choose the agreement that matters most.", "Define the next visible action and timing.", "Make a repair if needed."], ["Where has care not become visible?", "Which agreement needs specificity?", "What follow-through would rebuild trust?"]),
  p(6, "positive-interaction-ratio-challenge", "Positive Interaction Ratio Challenge", "Ritual", "Together", "Light", "7 days", "Practice increasing small positive bids, appreciations, and gestures across one week.", ["Low warmth", "Negativity bias", "Roommate feeling"], ["Choose a seven-day window.", "Each person offers three small positive interactions daily.", "Track appreciations, humor, affection, or helpful acts.", "Review what shifted at the end of the week."], ["Which positive gestures mattered most?", "What was easy to overlook?", "How did small actions affect the field?"]),
  p(6, "pattern-interrupt-plan", "Pattern Interrupt Plan", "Planning", "Together", "Standard", "15 minutes", "Create a concrete behavioral plan for interrupting a recurring reaction before it escalates.", ["Repeating behavior", "Avoidance", "Escalation"], ["Name the behavior to interrupt.", "Identify the earliest cue.", "Choose a replacement behavior.", "Choose a short phrase to signal the interrupt.", "Review after trying it once."], ["What cue tells me the old pattern is starting?", "What replacement action is realistic?", "How will we repair if we miss it?"]),

  p(7, "weekly-relationship-meeting", "Weekly Relationship Meeting", "Ritual", "Together", "Standard", "30 minutes", "A recurring container for appreciation, logistics, tensions, and shared agreements.", ["Unclear routines", "Life logistics", "Invisible labor"], ["Begin with one appreciation each.", "Review logistics and responsibilities.", "Name one tension early.", "Clarify or update one agreement.", "Close with one shared intention."], ["What structure would reduce strain?", "What expectation needs to be explicit?", "What agreement is ready to update?"]),
  p(7, "shared-agreement-review", "Shared Agreement Review", "Planning", "Together", "Standard", "20 minutes", "Clarify what is assumed, what is explicit, and what needs renegotiation.", ["Weak boundaries", "Broken agreements", "Recurring logistics conflict"], ["Choose one tense area of shared life.", "Name the current explicit agreement.", "Name hidden assumptions.", "Create one clear agreement with owner, timing, and review date.", "Decide how to repair if missed."], ["What have we assumed instead of agreed?", "Is this realistic now?", "How will we know if it works?"]),
  p(7, "boundary-and-calendar-design", "Boundary and Calendar Design", "Planning", "Together", "Standard", "25 minutes", "Turn boundaries, priorities, and care work into visible time and shared structure.", ["Overwhelm", "Weak boundaries", "Scheduling pressure"], ["Name the boundary or priority that needs protection.", "Place it visibly on the calendar.", "Name what must move or be declined.", "Assign ownership for follow-through.", "Set a review date."], ["What needs protection in time?", "What are we pretending can fit?", "What boundary would create relief?"]),
  p(7, "relationship-ritual-builder", "Relationship Ritual Builder", "Ritual", "Together", "Light", "15 minutes", "Design a simple repeatable ritual that protects connection, repair, or shared meaning.", ["Drifting apart", "Loss of ritual", "Need for consistency"], ["Choose the purpose of the ritual.", "Make it small enough to repeat.", "Choose when and where it happens.", "Add one sensory or symbolic element.", "Try it for two weeks before revising."], ["What rhythm would help us return to each other?", "What makes this ritual feel alive?", "How will we protect it?"]),

  p(8, "external-stressor-inventory", "External Stressor Inventory", "Assessment", "Either", "Light", "15 minutes", "Identify outside pressures shaping the relationship so partners stop personalizing systemic stress.", ["Financial pressure", "Scheduling pressure", "External stress"], ["List current external pressures.", "Circle the three affecting the relationship most.", "Name what each pressure makes harder.", "Choose one pressure to reduce, share, or support.", "Identify one practical next step."], ["What pressure have we treated as personal failure?", "What support is missing?", "What would make this less isolating?"]),
  p(8, "financial-pressure-conversation", "Financial Pressure Conversation", "Conversation", "Together", "Deep", "30 minutes", "Discuss money stress, fear, values, and decisions without turning pressure into blame.", ["Money tension", "Avoided financial talks", "Security fears"], ["Agree on a calm time and stop point.", "Each person names one financial fear.", "Name one value money is connected to.", "Review one practical decision or pressure.", "Choose one next financial action or support."], ["What does money represent emotionally?", "Where do we need more transparency?", "What outside support might help?"], ["For serious debt, legal, coercive, or safety concerns, seek qualified financial, legal, or advocacy support."]),
  p(8, "environment-for-intimacy-audit", "Environment for Intimacy Audit", "Planning", "Together", "Standard", "20 minutes", "Review how space, time, technology, money, and community conditions affect closeness.", ["Roommate feeling", "Technology distraction", "No time for connection"], ["Review spaces where you spend relational time.", "Name what supports intimacy and what interrupts it.", "Review technology habits.", "Identify one environmental change.", "Schedule a small experiment."], ["What conditions make intimacy easier?", "What quietly drains connection?", "What small environmental change could help?"]),
  p(8, "support-system-mapping", "Support System Mapping", "Support Pathway", "Either", "Standard", "20 minutes", "Map the people, professionals, communities, and resources that can support the relationship.", ["Lack of community support", "Isolation", "Persistent overwhelm"], ["List current supports.", "List missing supports.", "Identify one trusted person or professional pathway.", "Choose one concrete outreach step.", "Name what kind of support you are asking for."], ["Where are we too isolated?", "What kind of support would reduce pressure?", "Who can help without taking over?"], ["If there is danger, coercion, or crisis, prioritize immediate safety and professional support."]),
];

function p(
  horizonId: number,
  slug: string,
  title: string,
  type: PracticeType,
  mode: PracticeMode,
  intensity: PracticeIntensity,
  duration: string,
  summary: string,
  recommendedFor: string[],
  steps: string[],
  reflectionQuestions: string[],
  cautions?: string[],
): Practice {
  const horizonPrefix = ["", "awareness", "unconscious", "connection", "dynamics", "embodiment", "behavior", "container", "conditions"][horizonId];
  return {
    id: `${horizonPrefix}-${slug}`,
    slug,
    title,
    horizonIds: [horizonId],
    type,
    mode,
    intensity,
    duration,
    summary,
    recommendedFor,
    steps,
    reflectionQuestions,
    cautions,
  };
}

const horizonNames: Record<number, string> = {
  1: "Awareness",
  2: "Unconscious",
  3: "Connection",
  4: "Dynamics",
  5: "Embodiment",
  6: "Behavior",
  7: "Container",
  8: "Conditions",
};

const horizonNotes: Record<number, string> = {
  1: "Strengthening Awareness often softens Dynamics, improves Behavior, and makes Connection more honest because inner experience is named before it becomes a reaction.",
  2: "Working with the Unconscious can change Awareness, Connection, and Dynamics by making old protective patterns more visible and less automatic.",
  3: "Tending Connection often supports Awareness and Dynamics because felt safety makes truth easier to speak and repair easier to attempt.",
  4: "Clarifying Dynamics can improve Connection, Behavior, and Container by helping partners work with the pattern instead of treating each other as the problem.",
  5: "Supporting Embodiment can change Awareness, Connection, and Behavior because nervous-system capacity shapes what feels possible in conversation and intimacy.",
  6: "Changing Behavior makes care visible, supports trust in the Container, and can gradually reshape Connection and Dynamics.",
  7: "Strengthening the Container reduces strain on Connection, Behavior, and Conditions by turning invisible expectations into shared structure.",
  8: "Naming Conditions can relieve shame, clarify the Container, and help partners distinguish personal difficulty from external pressure.",
};

const signsByHorizon: Record<number, string[]> = {
  1: ["More precise self-understanding", "Less blame in first responses", "A clearer sense of what you need"],
  2: ["A little more compassion for protective patterns", "Less automatic defensiveness", "More choice before reacting"],
  3: ["Warmer tone", "More felt safety", "A stronger sense of being on the same side"],
  4: ["The pattern becomes easier to name", "Less personalization", "A clearer interruption point"],
  5: ["More body capacity", "A slower pace", "Less pressure around touch, repair, or decision-making"],
  6: ["Care becomes more visible", "Agreements become more concrete", "Repair feels more trustworthy"],
  7: ["Expectations become explicit", "Logistics feel less loaded", "The relationship has more usable structure"],
  8: ["Less shame about external stress", "More practical support", "A clearer distinction between love and life pressure"],
};

const specialEnrichment: Record<string, Partial<Practice>> = {
  "trigger-reflection": {
    cautions: ["If old wounds or trauma memories become intense, pause the exercise and seek qualified support."],
  },
  "shadow-reclaiming-journal": {
    summary: "Gently explore a strong judgment or projection as a doorway into Horizon 2: the hidden motives, protections, and disowned qualities that shape relationship from beneath the surface.",
    purpose: "To reclaim energy that has been pushed into blame without using that insight to excuse harmful behavior.",
    beforeYouBegin: "Choose a mild or moderate judgment, not an overwhelming trauma memory. Keep one hand on present-time safety: you are exploring a pattern, not forcing a confession.",
    cautions: [
      "Do not use shadow work to excuse harm, coercion, contempt, or boundary violations.",
      "If trauma intensity, dissociation, or fear of retaliation appears, pause and seek qualified support.",
    ],
  },
  "attachment-pattern-inquiry": {
    summary: "Notice how your attachment system tries to protect closeness when uncertainty, distance, or need feels threatening, so Horizon 2 patterns can become more workable and less automatic.",
    purpose: "To translate attachment activation into clearer needs and safer requests.",
    beforeYouBegin: "Use this after your body has settled enough to reflect. If you are still flooded, regulate first and return later.",
    cautions: [
      "This is a reflection tool, not a diagnosis of you or your partner.",
      "If attachment fear is connected to abuse, coercion, stalking, or danger, prioritize safety and outside support.",
    ],
  },
  "permissions-and-taboos-conversation": {
    summary: "Surface the unspoken rules that shape Horizon 4 Dynamics: what can be wanted, felt, named, negotiated, or refused inside the relationship.",
    purpose: "To make hidden relational rules discussable without forcing disclosure or agreement.",
    beforeYouBegin: "Agree that either person can pause. Start with a low-to-moderate topic before approaching highly charged material.",
    cautions: [
      "Do not pressure disclosure where safety, coercion, retaliation, or contempt is present.",
      "Some taboos need a skilled facilitator, therapist, mediator, or advocate rather than a private conversation.",
    ],
  },
  "embodied-intimacy-conversation": {
    summary: "Bring desire, touch, boundaries, energy, and consent into gentle language so Horizon 5 Embodiment can be honored without pressure or performance.",
    purpose: "To make intimacy safer by letting the body have a voice in the conversation.",
    beforeYouBegin: "Choose a calm time outside the moment of sexual pressure. Make explicit that no sexual activity is expected from this conversation.",
    cautions: [
      "Stop immediately if either person feels pressured, unsafe, numb, or unable to say no.",
      "For sexual pain, trauma, coercion, medical concerns, or major desire distress, seek qualified professional support.",
    ],
  },
  "financial-pressure-conversation": {
    summary: "Create a steadier conversation about money by naming fear, values, and practical next steps without turning Horizon 8 pressure into personal blame.",
    purpose: "To separate financial stress from relational worth and make one grounded decision together.",
    beforeYouBegin: "Set a clear time limit and choose one topic. Money conversations go better when the goal is clarity, not total resolution.",
    cautions: [
      "For serious debt, legal exposure, financial control, coercion, or safety concerns, seek qualified financial, legal, or advocacy support.",
      "Do not use this conversation to shame, threaten, or force access to private resources.",
    ],
  },
  "support-system-mapping": {
    summary: "Map the people, communities, professionals, and practical resources around the relationship so Horizon 8 Conditions become less isolating and more supported.",
    purpose: "To reduce the burden on the relationship by identifying support that does not have to come only from the two of you.",
    beforeYouBegin: "Include informal support and professional pathways. The goal is not to expose private details; it is to notice where support is missing.",
    cautions: [
      "If there is danger, coercion, abuse, or crisis, prioritize immediate safety and professional or emergency support.",
      "Choose helpers who can respect boundaries, privacy, and the agency of everyone involved.",
    ],
  },
};

function enrichPractice(practice: Practice): Practice {
  const horizonId = practice.horizonIds[0];
  const horizonName = horizonNames[horizonId] ?? "this horizon";
  const special = specialEnrichment[practice.slug] ?? {};
  const cautions = normalizeCautions([
    ...(practice.cautions ?? []),
    ...(special.cautions ?? []),
    ...defaultCautions(practice),
  ]);

  return {
    ...practice,
    ...special,
    summary: special.summary ?? enrichSummary(practice, horizonName),
    purpose: special.purpose ?? `To bring ${horizonName} into one concrete, humane action so insight can become lived change rather than another idea.`,
    beforeYouBegin: special.beforeYouBegin ?? beforeYouBegin(practice),
    steps: guidedSteps(practice, horizonName),
    reflectionQuestions: guidedQuestions(practice, horizonName),
    cautions: cautions.length ? cautions : undefined,
    soloVariation: soloVariation(practice, horizonName),
    togetherVariation: togetherVariation(practice, horizonName),
    signsItWorked: signsByHorizon[horizonId] ?? ["A little more clarity", "A softer next step", "More room to choose"],
    relatedHorizonNotes: horizonNotes[horizonId],
    closingReflection: `Close by naming one small thing you understand differently about ${horizonName}, and one next action that feels kind, specific, and possible.`,
  };
}

function enrichSummary(practice: Practice, horizonName: string) {
  return `${practice.summary} This ${horizonName} practice supports a small but meaningful shift from automatic reaction into clearer attention, kinder contact, and one next doable move.`;
}

function beforeYouBegin(practice: Practice) {
  if (practice.type === "Somatic") {
    return "Begin gently. Let the body set the pace, keep the practice low-pressure, and stop if either person feels overwhelmed or unsafe.";
  }

  if (practice.mode === "Together") {
    return "Choose a calm-enough moment, put phones away, and agree that either person can pause. The aim is contact and clarity, not winning.";
  }

  if (practice.intensity === "Deep") {
    return "Give yourself enough privacy and time to settle afterward. Work with what is present without forcing a breakthrough.";
  }

  return "Take one breath before beginning. Let the practice be small, honest, and complete enough for today.";
}

function guidedSteps(practice: Practice, horizonName: string) {
  return mergeUnique([openingStep(practice, horizonName), ...specificStepAdditions(practice), ...practice.steps, closingStep(practice)]).slice(0, 8);
}

function guidedQuestions(practice: Practice, horizonName: string) {
  return mergeUnique([
    ...practice.reflectionQuestions,
    horizonQuestion(practice, horizonName),
    changedQuestion(practice),
  ]).slice(0, 6);
}

function openingStep(practice: Practice, horizonName: string) {
  const byType: Partial<Record<PracticeType, string>> = {
    Reflection: `Begin with one recent moment and write the facts first, so ${horizonName} can be explored without adding extra story too quickly.`,
    Conversation: `Choose one focused topic and agree to speak in turns, keeping ${horizonName} as the lens rather than trying to solve the whole relationship.`,
    Ritual: `Mark the beginning with a simple cue, such as closing laptops, lighting a candle, or sitting face to face for ${practice.duration}.`,
    Somatic: `Start by checking consent and body capacity; let comfort, breath, and pacing guide the practice more than completion.`,
    Planning: `Choose one concrete area of shared life and write down what is currently unclear before designing anything new.`,
    Repair: "Begin with the specific rupture, not the whole history; keep attention on the impact that needs care now.",
    Assessment: `Look at one recent pattern as data, not as a verdict, and let ${horizonName} help you see what has been missed.`,
    "Support Pathway": "Start by naming where the relationship is carrying too much alone, then look outward for practical support.",
  };

  return byType[practice.type] ?? `Begin by naming what ${horizonName} is asking you to notice.`;
}

function specificStepAdditions(practice: Practice) {
  const additions: Record<string, string[]> = {
    "daily-self-contact-check-in": ["Separate the body signal, emotion, and request into three short lines."],
    "emotion-naming-practice": ["Use simple words first, such as sad, scared, angry, lonely, relieved, or grateful."],
    "body-signal-journal": ["Look for the earliest cue, not the loudest one."],
    "inner-dialogue-reflection": ["Underline the sentence that sounds least kind and rewrite it without self-abandoning."],
    "trigger-reflection": ["Name the difference between what happened now and what the old fear expected would happen."],
    "shadow-reclaiming-journal": ["Look for a 5 percent version of the judged quality in yourself, not a forced confession."],
    "attachment-pattern-inquiry": ["Translate the protective move into one direct need for closeness, distance, reassurance, or time."],
    "defense-mechanism-noticing": ["Ask what the defense protected and what it cost in the relationship field."],
    "deep-listening-practice": ["The listener reflects meaning before responding with their own view."],
    "we-space-check-in": ["Name the emotional weather between you in one word before discussing content."],
    "shared-meaning-reflection": ["Choose one ritual, value, or memory that still carries life for both of you."],
    "gratitude-and-appreciation-exchange": ["Make each appreciation specific enough that the other person can recognize the moment."],
    "conflict-pattern-mapping": ["Draw the loop as trigger, move, countermove, escalation, and aftermath."],
    "role-renegotiation-dialogue": ["Name what each role has been trying to protect before asking it to change."],
    "permissions-and-taboos-conversation": ["Use the phrase: one thing that has felt hard to say is... and let silence be allowed."],
    "communication-style-reflection": ["Name whether your default style is pursuing, withdrawing, explaining, fixing, protesting, or appeasing."],
    "nervous-system-reset": ["Orient to the room and choose one regulation cue: exhale, grounding, movement, water, or space."],
    "sleep-and-stress-check": ["Before interpreting the conflict, rate sleep, hunger, pain, stress, and energy."],
    "affection-without-agenda": ["Agree in advance that affection does not imply sex, repair, forgiveness, or further touch."],
    "embodied-intimacy-conversation": ["Each person names one yes, one no, and one maybe without negotiating it immediately."],
    "repair-attempt-practice": ["Say the impact back before explaining what you intended."],
    "follow-through-audit": ["Turn the most important agreement into a visible next action with a time and owner."],
    "positive-interaction-ratio-challenge": ["Track small bids that are easy to miss: warmth, humor, thanks, help, affection, and repair."],
    "pattern-interrupt-plan": ["Choose the earliest cue where the new behavior can realistically happen."],
    "weekly-relationship-meeting": ["Hold appreciation, logistics, tension, and agreements as separate agenda items."],
    "shared-agreement-review": ["Distinguish an explicit agreement from an assumption or preference."],
    "boundary-and-calendar-design": ["Put the boundary on the calendar and name what must be declined to protect it."],
    "relationship-ritual-builder": ["Make the ritual small enough to repeat on an ordinary week."],
    "external-stressor-inventory": ["Circle which pressures are external conditions rather than failures of love."],
    "financial-pressure-conversation": ["Keep numbers, fears, values, and next actions as separate parts of the conversation."],
    "environment-for-intimacy-audit": ["Notice how space, screens, noise, privacy, and timing shape closeness."],
    "support-system-mapping": ["Sort support into friends, community, professional help, practical help, and emergency pathways."],
  };

  return additions[practice.slug] ?? [];
}

function closingStep(practice: Practice) {
  if (practice.type === "Conversation") {
    return "Close by naming one thing you understood more clearly and one follow-up, if any, that needs a separate conversation.";
  }
  if (practice.type === "Planning") {
    return "Close by writing the next action, owner, timing, and review date.";
  }
  if (practice.type === "Somatic") {
    return "Close slowly; notice whether the body wants more contact, less contact, water, movement, or rest.";
  }
  if (practice.type === "Repair") {
    return "Close by asking what would make the repair more trustworthy in behavior, not just words.";
  }
  if (practice.type === "Assessment") {
    return "Close by choosing one experiment that would test what you learned without overhauling everything.";
  }
  if (practice.type === "Ritual") {
    return "Close with a repeatable cue: a phrase, gesture, or scheduled time that helps the ritual live beyond today.";
  }
  if (practice.type === "Support Pathway") {
    return "Close by choosing one concrete outreach step and what kind of support you are asking for.";
  }
  return "Close by naming one insight and one small action that would make the insight visible.";
}

function horizonQuestion(practice: Practice, horizonName: string) {
  const questions: Record<number, string> = {
    1: `What did ${horizonName} help me name before it became blame or withdrawal?`,
    2: `What protective pattern from ${horizonName} became more visible without needing to shame it?`,
    3: `What did ${horizonName} reveal about the quality of contact between us?`,
    4: `What did ${horizonName} show about the pattern we participate in together?`,
    5: `What did ${horizonName} reveal about body capacity, desire, stress, or safety?`,
    6: `What did ${horizonName} show about the behavior that would make care more visible?`,
    7: `What did ${horizonName} reveal about the structure, agreement, or rhythm we need?`,
    8: `What did ${horizonName} show about the outside pressures shaping us?`,
  };

  return questions[practice.horizonIds[0]] ?? `What did this reveal about ${horizonName} in this relationship?`;
}

function changedQuestion(practice: Practice) {
  if (practice.type === "Somatic") {
    return "What changed in breath, posture, pressure, warmth, or willingness after the practice?";
  }
  if (practice.type === "Conversation") {
    return "What changed in tone, defensiveness, warmth, or clarity after we spoke this way?";
  }
  if (practice.type === "Planning") {
    return "What changed once the next step became visible and specific?";
  }
  if (practice.type === "Repair") {
    return "What changed in trust or openness after impact and responsibility were named?";
  }
  return "What changed in clarity, reactivity, or choice after the practice?";
}

function soloVariation(practice: Practice, horizonName: string) {
  if (practice.mode === "Together") {
    return `If you are doing this alone, write both the facts and your imagined impact before inviting the other person. Keep the focus on your part of ${horizonName}.`;
  }

  return `Use this as a private ${horizonName} reflection. Write briefly, then choose one action that would be visible in relationship.`;
}

function togetherVariation(practice: Practice, horizonName: string) {
  if (practice.mode === "Solo") {
    return `This is primarily a solo practice. If sharing later, offer only the insight or request that feels grounded rather than reading the whole reflection aloud.`;
  }

  return `Take turns. Let one person complete a thought before the other responds, and keep returning to the question: what would help ${horizonName} become more workable between us?`;
}

function defaultCautions(practice: Practice) {
  const cautions: string[] = [];
  const text = `${practice.title} ${practice.summary} ${practice.recommendedFor.join(" ")}`.toLowerCase();

  if (practice.intensity === "Deep") {
    cautions.push("If the practice becomes contemptuous, threatening, or overwhelming, pause and return with appropriate support.");
  }
  if (text.includes("sex") || text.includes("sexual") || text.includes("intimacy") || text.includes("touch") || text.includes("affection")) {
    cautions.push("Consent, pacing, and the ability to say no matter more than completing the practice.");
  }
  if (text.includes("trauma") || text.includes("old wounds") || text.includes("attachment")) {
    cautions.push("If trauma material becomes intense, pause the exercise and seek qualified support.");
  }
  if (text.includes("money") || text.includes("financial")) {
    cautions.push("For serious financial, legal, or safety concerns, use appropriate professional support.");
  }

  return cautions;
}

function normalizeCautions(items: string[]) {
  const cautions = mergeUnique(items);
  const hasSexualSafety = cautions.some((caution) => /sexual pain|consent|pressured|coercion|touch|intimacy/i.test(caution));
  const hasFinancialSafety = cautions.some((caution) => /financial|debt|legal exposure|private resources/i.test(caution));
  const hasTraumaSafety = cautions.some((caution) => /trauma|old wounds|attachment fear|dissociation/i.test(caution));
  const hasCoercionSafety = cautions.some((caution) => /coercion|retaliation|abuse|danger|threatening|contempt/i.test(caution));

  return cautions.filter((caution) => {
    if (hasSexualSafety && caution === "Consent, pacing, and the ability to say no matter more than completing the practice.") {
      return !cautions.some((candidate) => candidate !== caution && /sexual pain|pressured|coercion|medical concerns/i.test(candidate));
    }
    if (hasFinancialSafety && caution === "For serious financial, legal, or safety concerns, use appropriate professional support.") {
      return !cautions.some((candidate) => candidate !== caution && /debt|legal exposure|financial control|private resources/i.test(candidate));
    }
    if (hasTraumaSafety && caution === "If trauma material becomes intense, pause the exercise and seek qualified support.") {
      return !cautions.some((candidate) => candidate !== caution && /trauma intensity|old wounds|attachment fear/i.test(candidate));
    }
    if (hasCoercionSafety && caution === "If the practice becomes contemptuous, threatening, or overwhelming, pause and return with appropriate support.") {
      return !cautions.some((candidate) => candidate !== caution && /coercion|retaliation|abuse|danger|contempt/i.test(candidate));
    }
    return true;
  });
}

function mergeUnique(items: string[]) {
  return Array.from(new Set(items.map((item) => item.trim()).filter(Boolean)));
}

export const practices: Practice[] = rawPractices.map(enrichPractice);

export function getPracticeBySlug(slug: string) {
  return practices.find((practice) => practice.slug === slug);
}

export function getPracticeById(id: string) {
  return practices.find((practice) => practice.id === id);
}

export function getPracticesByHorizonId(horizonId: number) {
  return practices.filter((practice) => practice.horizonIds.includes(horizonId));
}

export function getPracticesByHorizonIds(horizonIds: number[]) {
  const horizonIdSet = new Set(horizonIds);
  return practices.filter((practice) => practice.horizonIds.some((horizonId) => horizonIdSet.has(horizonId)));
}

export function getPracticesByMode(mode: PracticeMode) {
  return practices.filter((practice) => practice.mode === mode || practice.mode === "Either");
}

export function getPracticesByIntensity(intensity: PracticeIntensity) {
  return practices.filter((practice) => practice.intensity === intensity);
}

export function getPracticesByType(type: PracticeType) {
  return practices.filter((practice) => practice.type === type);
}

export function getSuggestedPracticesForHorizons(horizonIds: number[], limit = 6) {
  return getPracticesByHorizonIds(horizonIds).slice(0, limit);
}

export function getPracticeLibraryDiagnostics() {
  const countsByHorizon = Object.fromEntries(
    Array.from({ length: 8 }, (_, index) => {
      const horizonId = index + 1;
      return [horizonId, getPracticesByHorizonId(horizonId).length];
    }),
  ) as Record<number, number>;

  return {
    totalPractices: practices.length,
    countsByHorizon,
    hasExpectedTotal: practices.length === 32,
    everyHorizonHasFour: Object.values(countsByHorizon).every((count) => count === 4),
  };
}
