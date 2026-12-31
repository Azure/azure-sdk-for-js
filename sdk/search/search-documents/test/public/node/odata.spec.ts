// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { assert, describe, it } from "vitest";
import { odata } from "../../../src/index.js";

describe("odata", function () {
  it("simple string isn't changed", function () {
    const result = odata`Rooms/any(room: room/BaseRate lt 200) and Rating ge 4`;
    assert.strictEqual(result, "Rooms/any(room: room/BaseRate lt 200) and Rating ge 4");
  });

  it("substitutions are incorporated", function () {
    const rate = 200;
    const rating = 4;
    const result = odata`Rooms/any(room: room/BaseRate lt ${rate}) and Rating ge ${rating}`;
    assert.strictEqual(result, "Rooms/any(room: room/BaseRate lt 200) and Rating ge 4");
  });

  it("literals are escaped", function () {
    const value = "you're";
    const result = odata`search.ismatch('${value}', 'Description')`;
    assert.strictEqual(result, "search.ismatch('you''re', 'Description')");
  });

  it("unquoted literals are quoted", function () {
    const value = "you're";
    const result = odata`search.ismatch(${value}, 'Description')`;
    assert.strictEqual(result, "search.ismatch('you''re', 'Description')");
  });

  it("no arguments", function () {
    assert.strictEqual(odata`Foo eq 2`, "Foo eq 2");
  });

  it("one argument", function () {
    assert.strictEqual(odata`Foo eq ${2}`, "Foo eq 2");
  });

  it("many arguments", function () {
    assert.strictEqual(
      odata`Foo eq ${2} and Bar eq ${3} and Baz eq ${4} and Qux eq ${5} and Quux eq ${6}`,
      "Foo eq 2 and Bar eq 3 and Baz eq 4 and Qux eq 5 and Quux eq 6",
    );
  });

  it("null", function () {
    assert.strictEqual(odata`Foo eq ${null}`, "Foo eq null");
  });

  it("bool", function () {
    const x: boolean = true;
    assert.strictEqual(odata`Foo eq ${x}`, "Foo eq true");
    assert.strictEqual(odata`Foo eq ${true}`, "Foo eq true");
  });

  it("numbers", function () {
    assert.strictEqual(odata`Foo eq ${0}`, "Foo eq 0");
    assert.strictEqual(odata`Foo eq ${2}`, "Foo eq 2");
    assert.strictEqual(odata`Foo eq ${-2}`, "Foo eq -2");
    assert.strictEqual(odata`Foo eq ${2.5}`, "Foo eq 2.5");
  });

  it("limits", function () {
    assert.strictEqual(odata`Foo eq ${Number.NEGATIVE_INFINITY}`, "Foo eq -Infinity");
    assert.strictEqual(odata`Foo eq ${Number.POSITIVE_INFINITY}`, "Foo eq Infinity");
    assert.strictEqual(odata`Foo eq ${Number.NaN}`, "Foo eq NaN");
  });

  it("dates", function () {
    const date = new Date(1912, 6, 23, 11, 59, 59);
    const result: string = odata`Foo eq ${date}`;
    assert.strictEqual(result, `Foo eq ${date.toISOString()}`);
  });

  it("dates are unquoted ISO 8601 UTC literals", function () {
    const date = new Date("2024-01-02T03:04:05.678Z");
    assert.strictEqual(
      odata`lastRenovationDate ge ${date}`,
      "lastRenovationDate ge 2024-01-02T03:04:05.678Z",
    );
    assert.strictEqual(
      odata`a ge ${date} and b lt ${new Date("2024-12-31T23:59:59Z")}`,
      "a ge 2024-01-02T03:04:05.678Z and b lt 2024-12-31T23:59:59.000Z",
    );
  });

  it("dates do not depend on the local time zone", function () {
    const date = new Date("2024-06-15T12:30:00.000Z");
    const original = process.env.TZ;
    try {
      process.env.TZ = "America/Los_Angeles";
      const west = odata`Foo eq ${date}`;
      process.env.TZ = "Asia/Tokyo";
      const east = odata`Foo eq ${date}`;
      assert.strictEqual(west, "Foo eq 2024-06-15T12:30:00.000Z");
      assert.strictEqual(east, west);
    } finally {
      if (original === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = original;
      }
    }
  });

  it("text", function () {
    assert.strictEqual(odata`Foo eq ${"x"}`, "Foo eq 'x'");
    assert.strictEqual(odata`Foo eq ${"'"}`, "Foo eq ''''");
    assert.strictEqual(odata`Foo eq ${'"'}`, "Foo eq '\"'");
    assert.strictEqual(odata`Foo eq ${"bar"}`, "Foo eq 'bar'");
    assert.strictEqual(odata`Foo eq ${"bar's"}`, "Foo eq 'bar''s'");
    assert.strictEqual(odata`Foo eq ${'"bar"'}`, "Foo eq '\"bar\"'");
  });
});
