import { describe, expect, it } from "vitest";
import { loadPropertiesFromCsv } from "../src/data.js";
import { getInvalidPostcodePropertyIds, isValidUkPostcode, } from "../src/postcode.js";
const properties = loadPropertiesFromCsv("./technical-challenge-properties-september-2024.csv");
describe("postcode validation", () => {
    it("validates known good and bad UK postcodes", () => {
        expect(isValidUkPostcode("SW1A 1AA")).toBe(true);
        expect(isValidUkPostcode("B15 2T")).toBe(false);
    });
    it("returns property IDs with invalid postcodes", () => {
        const invalidIds = getInvalidPostcodePropertyIds(properties);
        expect(invalidIds.length).toBe(39);
        expect(invalidIds).toContain("p_1025");
        expect(invalidIds).toContain("p_1080");
        expect(invalidIds).not.toContain("p_1002");
    });
});
