import type { Property, PropertyStatus, Tenant } from "./types.js";

export function getPropertyStatus(
  property: Property,
  tenants: Tenant[],
  currentDateIso: string,
): PropertyStatus {
  const tenantCount = tenants.filter(
    (tenant) => tenant.propertyId === property.id,
  ).length;

  if (tenantCount === 0) {
    return "PROPERTY_VACANT";
  }

  if (currentDateIso > property.tenancyEndDate) {
    return "PROPERTY_OVERDUE";
  }

  if (tenantCount < property.capacity) {
    return "PARTIALLY_VACANT";
  }

  return "PROPERTY_ACTIVE";
}
