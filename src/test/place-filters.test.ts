import { describe, expect, it } from "vitest";
import { filterPlaces } from "@/lib/content";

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
});
