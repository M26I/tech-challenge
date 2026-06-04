import { describe, expect, it } from "vitest";
import { loadPropertiesFromCsv, loadTenantsFromCsv } from "../src/data.js";
import { getPropertyStatus } from "../src/status.js";
const properties = loadPropertiesFromCsv("./technical-challenge-properties-september-2024.csv");
const tenants = loadTenantsFromCsv("./technical-challenge-tenants-september-2024.csv");
function byId(id) {
    const property = properties.find((item) => item.id === id);
    if (!property) {
        throw new Error(`Missing property in test fixture: ${id}`);
    }
    return property;
}
describe("getPropertyStatus", () => {
    it("returns PROPERTY_VACANT when property has no tenants", () => {
        const status = getPropertyStatus(byId("p_1029"), tenants, "2026-06-04");
        expect(status).toBe("PROPERTY_VACANT");
    });
    it("returns PROPERTY_OVERDUE when tenancy end date is in the past", () => {
        const status = getPropertyStatus(byId("p_1002"), tenants, "2026-06-04");
        expect(status).toBe("PROPERTY_OVERDUE");
    });
    it("returns PARTIALLY_VACANT when there are tenants below capacity and not overdue", () => {
        const status = getPropertyStatus(byId("p_1003"), tenants, "2026-06-04");
        expect(status).toBe("PARTIALLY_VACANT");
    });
    it("returns PROPERTY_ACTIVE when occupancy is full and not overdue", () => {
        const status = getPropertyStatus(byId("p_1007"), tenants, "2026-06-04");
        expect(status).toBe("PROPERTY_ACTIVE");
    });
    it("does not treat equal date as overdue", () => {
        const property = {
            id: "p_test",
            address: "1 Test Street",
            postcode: "SW1A 1AA",
            monthlyRentPence: 100000,
            region: "ENGLAND",
            capacity: 2,
            tenancyEndDate: "2026-06-04",
        };
        const testTenants = [
            { id: "t_test_1", propertyId: "p_test", name: "Test One" },
        ];
        const status = getPropertyStatus(property, testTenants, "2026-06-04");
        expect(status).toBe("PARTIALLY_VACANT");
    });
});
