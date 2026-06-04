# Technical Challenge Solution

TypeScript + Node.js solution for the property/tenant challenge, implemented with pure functions and automated tests.

## Stack

- Node.js
- TypeScript
- Vitest
- Yarn

## Install

```bash
yarn install
```

## Run checks

```bash
yarn test
yarn build
```

## Data files

- `technical-challenge-properties-september-2024.csv`
- `technical-challenge-tenants-september-2024.csv`

## Implemented requirements

### 1) Average rent by region

- Function: `getAverageRentByRegion(properties, region)`
- Returns the average `monthlyRentPence` for that region.
- If no properties exist for the region, it returns `0`.

### 2) Monthly rent per tenant for a property

- Function: `getMonthlyRentPerTenant(property, tenants, unit)`
- Splits property rent equally among its tenants.
- Supports `unit` as `"pence"` or `"pounds"`.
- Throws if the property has no tenants.
- Pounds output is rounded to 2 decimal places (as requested).

### 3) Validate property postcodes

- Function: `isValidUkPostcode(postcode)` validates a UK postcode.
- Function: `getInvalidPostcodePropertyIds(properties)` returns property IDs with invalid postcodes.

### 4) Property status

- Function: `getPropertyStatus(property, tenants, currentDateIso)`
- Returns one of:
  - `PROPERTY_VACANT`
  - `PARTIALLY_VACANT`
  - `PROPERTY_ACTIVE`
  - `PROPERTY_OVERDUE`

Status logic:

- No tenants -> `PROPERTY_VACANT`
- At least one tenant and current date is past tenancy end date -> `PROPERTY_OVERDUE`
- At least one tenant, not overdue, and tenants `<` capacity -> `PARTIALLY_VACANT`
- At least one tenant, not overdue, and tenants `>=` capacity -> `PROPERTY_ACTIVE`

## Example usage

```ts
import {
  getAverageRentByRegion,
  getInvalidPostcodePropertyIds,
  getMonthlyRentPerTenant,
  getPropertyStatus,
  loadPropertiesFromCsv,
  loadTenantsFromCsv,
} from "./src/index.js";

const properties = loadPropertiesFromCsv("./technical-challenge-properties-september-2024.csv");
const tenants = loadTenantsFromCsv("./technical-challenge-tenants-september-2024.csv");

const averageWalesRent = getAverageRentByRegion(properties, "WALES");
const perTenantRentPounds = getMonthlyRentPerTenant(properties[0], tenants, "pounds");
const invalidPostcodeIds = getInvalidPostcodePropertyIds(properties);
const status = getPropertyStatus(properties[0], tenants, "2026-06-04");

console.log({ averageWalesRent, perTenantRentPounds, invalidPostcodeIds, status });
```
