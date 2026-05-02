export type PracticeMode = "Solo" | "Together" | "Either";

export type PracticeIntensity = "Light" | "Standard" | "Deep" | "Professional Support";

export type PracticeType =
  | "Reflection"
  | "Conversation"
  | "Ritual"
  | "Somatic"
  | "Planning"
  | "Repair"
  | "Assessment"
  | "Support Pathway";

export interface Practice {
  id: string;
  slug: string;
  title: string;
  horizonIds: number[];
  type: PracticeType;
  mode: PracticeMode;
  intensity: PracticeIntensity;
  duration: string;
  summary: string;
  recommendedFor: string[];
  steps: string[];
  reflectionQuestions: string[];
  cautions?: string[];
  purpose?: string;
  beforeYouBegin?: string;
  soloVariation?: string;
  togetherVariation?: string;
  signsItWorked?: string[];
  relatedHorizonNotes?: string;
  closingReflection?: string;
}
