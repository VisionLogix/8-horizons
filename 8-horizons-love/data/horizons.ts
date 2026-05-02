import { awareness } from "@/data/horizons/awareness";
import { behavior } from "@/data/horizons/behavior";
import { conditions } from "@/data/horizons/conditions";
import { connection } from "@/data/horizons/connection";
import { container } from "@/data/horizons/container";
import { dynamics } from "@/data/horizons/dynamics";
import { embodiment } from "@/data/horizons/embodiment";
import { unconscious } from "@/data/horizons/unconscious";
import type { Horizon, HorizonQuadrant } from "@/types/horizon";

export const horizons: Horizon[] = [
  awareness,
  unconscious,
  connection,
  dynamics,
  embodiment,
  behavior,
  container,
  conditions,
];

export function getHorizonBySlug(slug: string) {
  return horizons.find((horizon) => horizon.slug === slug);
}

export function getHorizonById(id: number) {
  return horizons.find((horizon) => horizon.id === id);
}

export function getRelatedHorizons(id: number) {
  const horizon = getHorizonById(id);
  if (!horizon) {
    return [];
  }

  const relatedIds = new Set([
    ...horizon.shapesOtherHorizons.map((influence) => influence.horizonId),
    ...horizon.shapedByOtherHorizons.map((influence) => influence.horizonId),
  ]);

  return horizons.filter((relatedHorizon) => relatedIds.has(relatedHorizon.id));
}

export function getHorizonsByQuadrant(quadrant: HorizonQuadrant) {
  return horizons.filter((horizon) => horizon.quadrant === quadrant);
}
