import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { filterPlaces, places } from "@/lib/content";

describe("municipality place filters", () => {
  it("includes both Leliani monuments when filtering by village", () => {
    expect(filterPlaces({ village: "ლელიანი" }).map((place) => place.slug)).toEqual([
      "leliani-st-theodore",
      "leliani-chreli-sakdari",
    ]);
  });

  it("includes the original waterfall trail in its settlement filter", () => {
    expect(
      filterPlaces({ village: "გურგენიანი", category: "nature" }).map((place) => place.slug),
    ).toEqual(["ninoskhevi-waterfall"]);
  });

  it("can find village monuments using English place names", () => {
    expect(filterPlaces({ q: "Tela", category: "history" }).map((place) => place.slug)).toEqual([
      "tela-archangels",
      "tela-fortress",
    ]);
  });

  it("does not treat an unknown visiting time as a short trip", () => {
    expect(filterPlaces({ village: "ლელიანი", duration: "short" })).toEqual([]);
  });

  it("uses the documented three-day duration even without an hourly estimate", () => {
    expect(filterPlaces({ duration: "multi" }).map((place) => place.slug)).toEqual([
      "black-rock-lake",
    ]);
  });

  it("provides a local, credited image for every place", () => {
    for (const place of places) {
      expect(place.image).not.toMatch(/^\/__l5e\//);
      expect(place.image).toBeTruthy();
      expect(existsSync(resolve(process.cwd(), "public", place.image.slice(1)))).toBe(true);
      expect(place.credit).toBeTruthy();
      expect(place.creditUrl).toMatch(/^https:\/\//);
    }
  });

  it("uses a different image for each place", () => {
    expect(new Set(places.map((place) => place.image)).size).toBe(places.length);
  });
});
