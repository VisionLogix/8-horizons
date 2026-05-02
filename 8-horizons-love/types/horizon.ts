export type HorizonQuadrant =
  | "Being"
  | "Doing"
  | "Being Together"
  | "Doing Together"
  | "interior-individual"
  | "interior-collective"
  | "exterior-individual"
  | "exterior-collective";

export type HorizonView = "self" | "shadow" | "we-space" | "pattern" | "body" | "action" | "system" | "world";

export type HorizonPerspective = "inside" | "outside";

export type HorizonColorToken = "teal" | "gold" | "coral" | "violet" | "sage" | "amber";

export interface HorizonFactor {
  id: string;
  label: string;
  description: string;
}

export interface HorizonQuestion {
  id: string;
  question: string;
  intent: string;
}

export interface Practice {
  id: string;
  title: string;
  duration: string;
  summary: string;
  steps: string[];
}

export interface HorizonPractice {
  id: string;
  practiceId: Practice["id"];
  title: string;
  description: string;
  frequency: string;
}

export interface HorizonInfluence {
  horizonId: number;
  summary: string;
}

export interface HorizonResource {
  id: string;
  title: string;
  type: "exercise" | "article" | "audio" | "video" | "worksheet" | "external";
  summary: string;
}

export interface HorizonCaseStudy {
  id: string;
  title: string;
  summary: string;
  reflectionPrompt: string;
}

export interface PopularRelationshipBook {
  id: string;
  title: string;
  author?: string;
  relevance: string;
}

export interface Horizon {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  quadrant: HorizonQuadrant;
  view: HorizonView | string;
  perspective?: HorizonPerspective;
  subtitle: string;
  essence: string;
  summary: string;
  colorTokens: {
    primary: HorizonColorToken;
    accent: HorizonColorToken;
  };
  colorToken?: HorizonColorToken | string;
  iconName: string;
  keyFactors: HorizonFactor[];
  everydayExamples: string[];
  keyQuestions: HorizonQuestion[];
  signsOfHealth: string[];
  signsOfNeglect: string[];
  keyPractices: HorizonPractice[];
  commonChallenges: string[];
  toolsAndResources: HorizonResource[];
  caseStudies: HorizonCaseStudy[];
  impactOfNeglect: string[];
  measurementIndicators: string[];
  shapesOtherHorizons: HorizonInfluence[];
  shapedByOtherHorizons: HorizonInfluence[];
  popularRelationshipBooks: PopularRelationshipBook[];
  sourceMarkdown: string;
}
