// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

function formatNullAndUndefined(input: unknown): string | unknown {
  if (input === null || input === undefined) {
    return "null";
  }

  return input;
}

/**
 * Formats a Date as an OData Edm.DateTimeOffset literal, for example
 * `2024-01-02T03:04:05.678Z`. These literals are not quoted in filters.
 * The default `Date` string conversion is locale and time-zone dependent
 * and is not a valid literal.
 */
function formatDate(input: Date): string {
  if (Number.isNaN(input.getTime())) {
    throw new RangeError("Cannot use an invalid Date in an OData filter expression.");
  }
  return input.toISOString();
}

function escapeQuotesIfString(input: unknown, previous: string): string | unknown {
  let result = input;

  if (typeof input === "string") {
    result = input.replace(/'/g, "''");
    // check if we need to escape this literal
    if (!previous.trim().endsWith("'")) {
      result = `'${result}'`;
    }
  }

  return result;
}

/**
 * Escapes an odata filter expression to avoid errors with quoting string literals.
 * Example usage:
 * ```ts snippet:ReadmeSampleOdataUsage
 * import { odata } from "@azure/search-documents";
 *
 * const baseRateMax = 200;
 * const ratingMin = 4;
 * const filter = odata`Rooms/any(room: room/BaseRate lt ${baseRateMax}) and Rating ge ${ratingMin}`;
 * ```
 * For more information on supported syntax see:
 * https://learn.microsoft.com/azure/search/search-query-odata-filter
 * @param strings - Array of strings for the expression
 * @param values - Array of values for the expression
 */
export function odata(strings: TemplateStringsArray, ...values: unknown[]): string {
  const results = [];
  for (let i = 0; i < strings.length; i++) {
    results.push(strings[i]);
    if (i < values.length) {
      if (values[i] === null || values[i] === undefined) {
        results.push(formatNullAndUndefined(values[i]));
      } else if (values[i] instanceof Date) {
        results.push(formatDate(values[i] as Date));
      } else {
        results.push(escapeQuotesIfString(values[i], strings[i]));
      }
    }
  }
  return results.join("");
}
