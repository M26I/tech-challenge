import type { CurrencyUnit, Property, Tenant } from "./types.js";

export function getAverageRentByRegion(
  properties: Property[],
  region: string,
): number {
  const normalizedRegion = region.trim().toUpperCase();
  const inRegion = properties.filter(
    (property) => property.region === normalizedRegion,
  );
  if (inRegion.length === 0) {
    return 0;
  }

  const totalRentPence = inRegion.reduce(
    (sum, property) => sum + property.monthlyRentPence,
    0,
  );

  return totalRentPence / inRegion.length;
}

export function getMonthlyRentPerTenant(
  property: Property,
  tenants: Tenant[],
  unit: CurrencyUnit,
): number {
  const propertyTenants = tenants.filter(
    (tenant) => tenant.propertyId === property.id,
  );

  if (propertyTenants.length === 0) {
    throw new Error(`Property ${property.id} has no tenants.`);
  }

  const perTenantPence = property.monthlyRentPence / propertyTenants.length;
  if (unit === "pence") {
    return perTenantPence;
  }

  // Business requirement: when requested in pounds, return to 2 decimal places.
  return Number((perTenantPence / 100).toFixed(2));
}
