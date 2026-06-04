import type { Property } from "./types.js";

// Standard UK postcode regex including GIR 0AA special case.
const UK_POSTCODE_REGEX =
  /^(GIR 0AA|(?:[A-PR-UWYZ][A-HK-Y]?\d[\dA-HJKSTUW]?|[A-PR-UWYZ]\d[A-HJKSTUW]|[A-PR-UWYZ][A-HK-Y]\d[ABEHMNPRVWXY])\s?\d[ABD-HJLNP-UW-Z]{2})$/i;

export function isValidUkPostcode(postcode: string): boolean {
  return UK_POSTCODE_REGEX.test(postcode.trim().toUpperCase());
}

export function getInvalidPostcodePropertyIds(properties: Property[]): string[] {
  return properties
    .filter((property) => !isValidUkPostcode(property.postcode))
    .map((property) => property.id);
}
