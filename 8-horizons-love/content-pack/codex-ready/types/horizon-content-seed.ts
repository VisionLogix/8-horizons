export type HorizonQuadrant = 'Being' | 'Doing' | 'Being Together' | 'Doing Together';
export type HorizonPerspective = 'inside' | 'outside';

export type HorizonContentSeed = {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  subtitle: string;
  quadrant: HorizonQuadrant;
  view: string;
  perspective: HorizonPerspective;
  essence: string;
  colorToken: string;
  sourceMarkdown: string;
};
