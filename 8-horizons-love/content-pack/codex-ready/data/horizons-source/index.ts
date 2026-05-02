import { awarenessContent } from './awareness';
import { unconsciousContent } from './unconscious';
import { connectionContent } from './connection';
import { dynamicsContent } from './dynamics';
import { embodimentContent } from './embodiment';
import { behaviorContent } from './behavior';
import { containerContent } from './container';
import { conditionsContent } from './conditions';

export const horizonContentSeeds = [
  awarenessContent,
  unconsciousContent,
  connectionContent,
  dynamicsContent,
  embodimentContent,
  behaviorContent,
  containerContent,
  conditionsContent
];

export const getHorizonContentSeedBySlug = (slug: string) =>
  horizonContentSeeds.find((horizon) => horizon.slug === slug);

export const getHorizonContentSeedById = (id: number) =>
  horizonContentSeeds.find((horizon) => horizon.id === id);
