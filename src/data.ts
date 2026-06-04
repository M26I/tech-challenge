import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "csv-parse/sync";
import type { Property, Region, Tenant } from "./types.js";

function parseCsvRows(filePath: string): string[][] {
  const absolutePath = resolve(filePath);
  const file = readFileSync(absolutePath, "utf8");

  return parse(file, {
    columns: false,
    skip_empty_lines: true,
    trim: true,
  }).slice(1) as string[][];
}

export function loadPropertiesFromCsv(filePath: string): Property[] {
  return parseCsvRows(filePath).map((columns) => {
    const [id, address, postcode, monthlyRentPence, region, capacity, tenancyEndDate] =
      columns;

    return {
      id,
      address,
      postcode,
      monthlyRentPence: Number(monthlyRentPence),
      region: region as Region,
      capacity: Number(capacity),
      tenancyEndDate,
    };
  });
}

export function loadTenantsFromCsv(filePath: string): Tenant[] {
  return parseCsvRows(filePath).map((columns) => {
    const [id, propertyId, name] = columns;

    return {
      id,
      propertyId,
      name,
    };
  });
}
