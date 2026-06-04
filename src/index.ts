export { loadPropertiesFromCsv, loadTenantsFromCsv } from "./data.js";
export { getInvalidPostcodePropertyIds, isValidUkPostcode } from "./postcode.js";
export { getAverageRentByRegion, getMonthlyRentPerTenant } from "./rent.js";
export { getPropertyStatus } from "./status.js";
export type {
  CurrencyUnit,
  Property,
  PropertyStatus,
  Region,
  Tenant,
} from "./types.js";
