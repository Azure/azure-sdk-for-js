// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { parseXML } from "../../src/index.js";
import { assert, it } from "vitest";

it.each(["&nbsp;&copy;&euro;", "&#0;&#xD800;&#x110000;"])(
  "leaves unsupported XML references literal in text and attributes: %s",
  async (references) => {
    assert.deepStrictEqual(await parseXML(`<root value="${references}">${references}</root>`), {
      $: { value: references },
      _: references,
    });
  },
);
