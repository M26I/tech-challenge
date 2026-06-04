import { describe, expect, it } from "vitest";
import { loadPropertiesFromCsv } from "../src/data.js";
import { getAverageRentByRegion } from "../src/rent.js";

const properties = loadPropertiesFromCsv(
  "./technical-challenge-properties-september-2024.csv",
);

describe("getAverageRentByRegion", () => {
  it("returns a number for a known region", () => {
    const average = getAverageRentByRegion(properties, "ENGLAND");

    expect(typeof average).toBe("number");
    expect(average).toBeGreaterThan(0);
  });

  it("returns 0 for an unknown region", () => {
    const average = getAverageRentByRegion(properties, "UNKNOWN");

    expect(average).toBe(0);
  });

  it("accepts case-insensitive region input", () => {
    expect(getAverageRentByRegion(properties, "wales")).toBe(
      getAverageRentByRegion(properties, "WALES"),
    );
  });

  it("matches a direct calculation for WALES", () => {
    const expected =
      properties
        .filter((property) => property.region === "WALES")
        .reduce((sum, property) => sum + property.monthlyRentPence, 0) /
      properties.filter((property) => property.region === "WALES").length;

    expect(getAverageRentByRegion(properties, "WALES")).toBe(expected);
  });
});
