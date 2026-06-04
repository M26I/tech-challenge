import { describe, expect, it } from "vitest";
import { loadPropertiesFromCsv, loadTenantsFromCsv } from "../src/data.js";
import { getMonthlyRentPerTenant } from "../src/rent.js";
const properties = loadPropertiesFromCsv("./technical-challenge-properties-september-2024.csv");
const tenants = loadTenantsFromCsv("./technical-challenge-tenants-september-2024.csv");
describe("getMonthlyRentPerTenant", () => {
    it("returns monthly rent per tenant in pence", () => {
        const property = properties.find((p) => p.id === "p_1007");
        expect(property).toBeDefined();
        const rent = getMonthlyRentPerTenant(property, tenants, "pence");
        expect(rent).toBe(26020);
    });
    it("returns monthly rent per tenant in pounds rounded to 2 decimals", () => {
        const property = properties.find((p) => p.id === "p_1009");
        expect(property).toBeDefined();
        const rent = getMonthlyRentPerTenant(property, tenants, "pounds");
        expect(rent).toBe(1743);
    });
    it("throws when property has no tenants", () => {
        const property = properties.find((p) => p.id === "p_1029");
        expect(property).toBeDefined();
        expect(() => getMonthlyRentPerTenant(property, tenants, "pence")).toThrow("has no tenants");
    });
});
