import { getPlace, type Place } from "./content";

export const MAX_ROUTE_STOPS = 5;

export function normalizeStops(value: string | undefined) {
  if (!value) return [] as string[];
  return [...new Set(value.split(",").filter((slug) => Boolean(getPlace(slug))))].slice(
    0,
    MAX_ROUTE_STOPS,
  );
}

export function getRoutePlaces(stops: string[]) {
  return stops.map((slug) => getPlace(slug)).filter((place): place is Place => Boolean(place));
}

export function calculateRoute(routePlaces: Place[]) {
  const totalDistance = routePlaces.reduce((sum, place) => sum + (place.distanceKm ?? 0), 0);
  const totalHours = routePlaces.reduce((sum, place) => sum + (place.visitHours ?? 0), 0);
  const incomplete = routePlaces.some(
    (place) => place.distanceKm === null || (place.visitHours === null && !place.days),
  );
  const dayUnits = routePlaces.reduce(
    (sum, place) => sum + (place.days ?? (place.visitHours ?? 0) / 8),
    0,
  );
  const estimatedDays = incomplete
    ? null
    : routePlaces.length === 0
      ? 0
      : Math.max(1, Math.ceil(dayUnits));
  const includesMultiDay = routePlaces.some((place) => Boolean(place.days));
  return { totalDistance, totalHours, estimatedDays, includesMultiDay, incomplete };
}

export function moveStop(stops: string[], index: number, direction: -1 | 1) {
  const target = index + direction;
  if (index < 0 || target < 0 || index >= stops.length || target >= stops.length) return stops;
  const next = [...stops];
  const current = next[index];
  const destination = next[target];
  if (current === undefined || destination === undefined) return stops;
  next[index] = destination;
  next[target] = current;
  return next;
}
