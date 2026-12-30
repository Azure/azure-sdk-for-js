// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export function validatePathParameter(value: string, name: string): void {
  if (value === undefined || value === null || value === "" || value === "." || value === "..") {
    throw new TypeError(`${name} cannot be empty, '.' or '..'.`);
  }
}
