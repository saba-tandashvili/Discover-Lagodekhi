import { describe, expect, it } from "vitest";
import { calculateRoute, getRoutePlaces, moveStop, normalizeStops } from "@/lib/route-plan";

describe("route planning", () => {
  it("keeps valid stops unique and preserves their chosen order", () => {
    expect(normalizeStops("machi-fortress,unknown,machi-fortress,rocho-waterfall")).toEqual([
      "machi-fortress",
      "rocho-waterfall",
    ]);
  });

  it("limits a shared route to five stops", () => {
    expect(
      normalizeStops(
        "ninoskhevi-waterfall,rocho-waterfall,machi-fortress,black-rock-lake,local-history-museum,nature-interpretation-path",
      ),
    ).toHaveLength(5);
  });

  it("counts the Black Rock Lake route as a three-day trip", () => {
    const route = getRoutePlaces(["black-rock-lake"]);
    expect(calculateRoute(route)).toMatchObject({
      totalDistance: 48,
      estimatedDays: 3,
      includesMultiDay: true,
    });
  });

  it("moves a stop only within the route boundaries", () => {
    expect(moveStop(["a", "b", "c"], 1, -1)).toEqual(["b", "a", "c"]);
    expect(moveStop(["a", "b"], 0, -1)).toEqual(["a", "b"]);
  });

  it("does not invent distance or days for a monument with unknown visiting data", () => {
    expect(calculateRoute(getRoutePlaces(["tela-archangels"]))).toMatchObject({
      totalDistance: 0,
      totalHours: 0,
      estimatedDays: null,
      incomplete: true,
    });
  });

  it("only sums confirmed distances in a mixed itinerary", () => {
    expect(
      calculateRoute(getRoutePlaces(["ninoskhevi-waterfall", "tela-archangels"])),
    ).toMatchObject({
      totalDistance: 8.5,
      estimatedDays: null,
      incomplete: true,
    });
  });
});
